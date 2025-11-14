const fileSystemData = [
  {
    id: 1,
    name: "src",
    type: "folder",
    children: [
      {
        id: 2,
        name: "components",
        type: "folder",
        children: [
          {
            id: 3,
            name: "Header.js",
            type: "file",
            content: "console.log('Header');"
          }
        ]
      },
      {
        id: 4,
        name: "App.js",
        type: "file",
        content: "console.log('App file');"
      }
    ]
  },
  {
    id: 5,
    name: "public",
    type: "folder",
    children: [
      {
        id: 6,
        name: "index.html",
        type: "file",
        content: "<html><body>Welcome</body></html>"
      }
    ]
  }
];

export default fileSystemData;
