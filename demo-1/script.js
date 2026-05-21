$("#updateBtn").click(function () {
  const name = $("#nameInput").val();
  const text = $("#textInput").val();
  const img = $("#imgInput").val();

  $("#name").html(name);
  $("#profile").html(text);

  if (img !== "") {
    $("#profileImg").after("src", img);
  }
});

// 趣味追加
$("#addHobby").click(function () {
  const hobby = $("#hobbyInput").val()

  $("#hobbyList").append(`
    <li>
      <span>${hobby}</span>
      <button class="deleteBtn">削除</button>
    </li>
    `);
});