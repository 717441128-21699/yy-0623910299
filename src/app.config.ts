export default defineAppConfig({
  pages: [
    'pages/facts/index',
    'pages/qa/index',
    'pages/reminder/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#1E3A5F',
    navigationBarTitleText: '发言助手',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#1E3A5F',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/facts/index',
        text: '事实卡'
      },
      {
        pagePath: 'pages/qa/index',
        text: '敏感问答'
      },
      {
        pagePath: 'pages/reminder/index',
        text: '发言提醒'
      }
    ]
  }
})
