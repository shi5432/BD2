function showMessage() {
  // idを使って気温の表を取得する
  const tableArea = document.getElementById("data-tb");

  // classを使って観光スポットのリストを取得する
  const spots = document.getElementsByClassName("mylist");

  // 表とリストの情報を画面に表示する
  document.getElementById("result").textContent =
    "気温の表：" + tableArea.getElementsByTagName("tr").length +
    "行、観光スポット：" +
    spots[0].getElementsByTagName("li").length + "か所";
}
