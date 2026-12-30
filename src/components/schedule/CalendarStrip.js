import React, { Component, PureComponent } from 'react';
import {
  View,
  Text,
  FlatList,
  Platform,
  Dimensions,
  StyleSheet,
  PanResponder,
  TouchableOpacity,
} from 'react-native';
import Weeks from './Weeks';
import {
  format,
  addDays,
  subDays,
  eachDayOfInterval,
  isFuture,
  isSameDay,
  endOfWeek,
  getISOWeek,
  startOfToday,
  startOfWeek,
  differenceInDays,
} from 'date-fns';
import ChineseLunar from 'chinese-lunar';
import { zhCN } from 'date-fns/locale/zh-CN';

const width = Dimensions.get('window').width;
const ITEM_LENGTH = width / 7;
class DateItem extends PureComponent {
  render() {
    const { showLunar } = this.props;
    const { item, highlight, marked, onItemPress } = this.props;
    const solar = format(item, 'd');
    const lunar = showLunar && ChineseLunar.solarToLunar(item, 'd');
    return (
      <View style={styles.itemContainer}>
        <TouchableOpacity style={styles.itemWrapButton} onPress={onItemPress}>
          <View
            style={[
              styles.itemView,
              !showLunar && styles.solarOnly,
              highlight && styles.selectedDay,
            ]}
          >
            <Text
              style={[
                styles.itemDateText,
                highlight && styles.selectedText,
              ]}
            >
              {solar}
            </Text>
            {showLunar && (
              <Text
                style={[
                  styles.itemLunarText,
                  highlight && styles.selectedText,
                ]}
              >
                {lunar}
              </Text>
            )}
            {marked && (
              <View
                style={[
                  styles.itemBottomDot,
                  highlight && styles.selectedDot,
                ]}
              />
            )}
          </View>
        </TouchableOpacity>
      </View>
    );
  }
}

class CalendarStrip extends Component {
  constructor(props) {
    super(props);
    this.state = {
      datas: this.getInitialDates(),
      isTodayVisible: true,
      pageOfToday: 2, // page of today in calendar, start from 0
      currentPage: 2, // current page in calendar,  start from 0
    };

    const touchThreshold = 50;
    const speedThreshold = 0.2;
    this._panResponder = PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        const { dy, vy } = gestureState;
        if (dy > touchThreshold && vy > speedThreshold) {
          const { onSwipeDown } = this.props;
          onSwipeDown && onSwipeDown();
        }
        return false;
      },
      onPanResponderRelease: () => {},
    });
  }

  componentDidUpdate(previousProps) {
    if (isSameDay(previousProps.selectedDate, this.props.selectedDate)) return;
    const nextSelectedDate = this.props.selectedDate;
    if (!this.currentPageDatesIncludes(nextSelectedDate)) {
      const sameDay = d => isSameDay(d, nextSelectedDate);
      if (this.state.datas.find(sameDay)) {
        let selectedIndex = this.state.datas.findIndex(sameDay);
        if (selectedIndex === -1) selectedIndex = this.state.pageOfToday; // in case not find
        const selectedPage = Math.floor(selectedIndex / 7);
        this.scrollToPage(selectedPage);
      } else {
        // not born, then spawn these dates, then scroll to it.
        // past: born [startOfThatWeek, last]
        // future: born [first, endOfThatWeek]
        // momentumEnd() handle pageOfToday and currentPage
        if (isFuture(nextSelectedDate)) {
          const head = this.state.datas[0];
          const tail = endOfWeek(nextSelectedDate);
          const days = eachDayOfInterval({ start: head, end: tail });
          this.setState(
            {
              datas: days,
              isTodayVisible: false,
            },
            () => {
              const page = Math.floor(days.length / 7) - 1;
              // to last page
              this.scrollToPage(page);
            },
          );
        } else {
          const head = startOfWeek(nextSelectedDate);
          const tail = this.state.datas[this.state.datas.length - 1];
          const days = eachDayOfInterval({ start: head, end: tail });
          this.setState(
            {
              datas: days,
              isTodayVisible: false,
            },
            () => {
              // to first page
              this.scrollToPage(0);
            },
          );
        }
      }
    }
  }

  scrollToPage = (page, animated = true) => {
    this._calendar.scrollToIndex({ animated, index: 7 * page });
  };

  currentPageDatesIncludes = date => {
    const { currentPage } = this.state;
    const currentPageDates = this.state.datas.slice(
      7 * currentPage,
      7 * (currentPage + 1),
    );
    // dont use currentPageDates.includes(date); because can't compare Date in it
    return !!currentPageDates.find(d => isSameDay(d, date));
  };

  getInitialDates() {
    const today = startOfToday();
    const last2WeekOfToday = subDays(today, 7 * 2);
    const next2WeekOfToday = addDays(today, 7 * 2);
    const startLast2Week = startOfWeek(last2WeekOfToday);
    const endNext2Week = endOfWeek(next2WeekOfToday);
    const eachDays = eachDayOfInterval({
      start: startLast2Week,
      end: endNext2Week,
    });
    return eachDays;
  }

  loadNextTwoWeek(originalDates) {
    const originalFirstDate = originalDates[0];
    const originalLastDate = originalDates[originalDates.length - 1];
    const lastDayOfNext2Week = addDays(originalLastDate, 7 * 2);
    const eachDays = eachDayOfInterval({
      start: originalFirstDate,
      end: lastDayOfNext2Week,
    });
    this.setState({ datas: eachDays });
  }

  loadPreviousTwoWeek(originalDates) {
    const originalFirstDate = originalDates[0];
    const originalLastDate = originalDates[originalDates.length - 1];
    const firstDayOfPrevious2Week = subDays(originalFirstDate, 7 * 2);
    const eachDays = eachDayOfInterval({
      start: firstDayOfPrevious2Week,
      end: originalLastDate,
    });
    this.setState(
      prevState => ({
        datas: eachDays,
        currentPage: prevState.currentPage + 2,
        pageOfToday: prevState.pageOfToday + 2,
      }),
      () => {
        this.scrollToPage(2, false);
      },
    );
  }

  _renderHeader = () => {
    const { selectedDate, onPressGoToday, isChinese, showWeekNumber } =
      this.props;

    const dateFormatted = isChinese
      ? format(selectedDate, "yyyy/MM/dd '周'EEEEEE", { locale: zhCN })
      : format(selectedDate, 'yyyy/MM/dd EEE');
    const weekNumber = getISOWeek(selectedDate);
    return (
      <View style={styles.header}>
        <Text style={styles.headerDate}>{dateFormatted}</Text>
        {showWeekNumber && (
          <Text style={styles.headerDateWeek}>{` W${weekNumber}`}</Text>
        )}
        {!this.state.isTodayVisible && (
          <TouchableOpacity
            style={styles.headerGoTodayButton}
            onPress={() => {
              const page = this.state.pageOfToday;
              onPressGoToday && onPressGoToday(startOfToday());
              this.scrollToPage(page);
            }}
          >
            <Text style={styles.todayText}>T</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  _stringToDate = dateString => {
    // '2018-01-01' => Date
    const dateArr = dateString.split('-');
    const [y, m, d] = dateArr.map(ds => parseInt(ds, 10));
    // CAVEAT: Jan is 0
    return new Date(y, m - 1, d);
  };

  render() {
    const {
      isChinese,
      markedDate,
      onPressDate,
      selectedDate,
      showChineseLunar,
    } = this.props;
    const marked = markedDate.map(ds => this._stringToDate(ds));
    return (
      <View style={styles.container} {...this._panResponder.panHandlers}>
        {this._renderHeader()}
        <Weeks isChinese={isChinese} />
        <FlatList
          ref={ref => {
            this._calendar = ref;
          }}
          bounces={false}
          horizontal
          pagingEnabled
          initialScrollIndex={14}
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={this.momentumEnd}
          scrollEventThrottle={500}
          getItemLayout={(data, index) => ({
            length: ITEM_LENGTH,
            offset: ITEM_LENGTH * index,
            index,
          })}
          onEndReached={() => {
            this.onEndReached();
          }}
          onEndReachedThreshold={0.01}
          data={this.state.datas}
          extraData={selectedDate}
          keyExtractor={item => item.toISOString()}
          renderItem={({ item }) => (
            <DateItem
              item={item}
              showLunar={showChineseLunar}
              onItemPress={() => onPressDate && onPressDate(item)}
              highlight={isSameDay(selectedDate, item)}
              marked={marked.find(d => isSameDay(d, item))}
            />
          )}
        />
      </View>
    );
  }

  momentumEnd = event => {
    /**
         {
        contentInset: { bottom: 0, top: 0, left: 0, right: 0 },
        zoomScale: 1,
        contentOffset: { y: 0, x: 1875 },
        layoutMeasurement: { height: 50, width: 375 },
        contentSize: { height: 50, width: 2625 }
      }
         */
    const firstDayInCalendar = this.state.datas[0];
    const daysBeforeToday = differenceInDays(firstDayInCalendar, new Date());
    const pageOfToday = Math.floor(Math.abs(daysBeforeToday / 7));
    const screenWidth = event.nativeEvent.layoutMeasurement.width;
    const currentPage = Math.round(
      event.nativeEvent.contentOffset.x / screenWidth,
    );
    this.setState({
      pageOfToday,
      currentPage,
      isTodayVisible: currentPage === pageOfToday,
    });

    // swipe to head ~ load 2 weeks
    if (event.nativeEvent.contentOffset.x < width) {
      this.loadPreviousTwoWeek(this.state.datas);
    }
  };

  onEndReached() {
    this.loadNextTwoWeek(this.state.datas);
  }
}

CalendarStrip.defaultProps = {
  markedDate: [],
  isChinese: false,
  showWeekNumber: false,
  showChineseLunar: false,
};

const styles = StyleSheet.create({
  container: {
    width,
    height: 30 + 30 + 50,
  },
  header: {
    height: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  headerDate: {
    color: 'gray',
    fontSize: 13,
  },
  headerDateWeek: {
    color: 'rgba(188,205,154,0.64)',
    fontSize: 14,
  },
  headerGoTodayButton: {
    borderRadius: 10,
    width: 20,
    height: 20,
    backgroundColor: 'rgba(188,205,154,0.64)',
    position: 'absolute',
    top: 5,
    right: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  todayText: {
    fontSize: 12,
    color: 'white',
  },
  itemContainer: {
    width: width / 7,
    height: 50,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(100,100,100,0.1)',
  },
  itemWrapButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemView: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'white',
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  solarOnly: { paddingTop: 10 },
  selectedDay: { backgroundColor: 'rgba(188,205,154,0.64)' },
  selectedText: { color: '#fff' },
  selectedDot: { backgroundColor: 'white' },
  itemDateText: {
    color: 'rgba(65,74,56,0.9)',
    fontSize: 15,
    lineHeight: Platform.OS === 'ios' ? 19 : 15,
  },
  itemLunarText: {
    color: 'gray',
    fontSize: 10,
  },
  itemBottomDot: {
    backgroundColor: 'rgba(188,205,154,0.64)',
    width: 4,
    left: 20,
    height: 4,
    bottom: 4,
    borderRadius: 2,
    position: 'absolute',
  },
});

export default CalendarStrip;
