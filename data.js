// Auto-generated from verified D:\Antigravity\PHP\on tap PHP.docx (120 unique questions, 120 explanations)
window.PHP_CHAPTERS = [
  {
    "id": "co-ban",
    "name": "Cơ bản & Biến",
    "short": "Cơ bản"
  },
  {
    "id": "vong-lap",
    "name": "Điều khiển & Vòng lặp",
    "short": "Vòng lặp"
  },
  {
    "id": "form",
    "name": "Form & Validation",
    "short": "Form"
  },
  {
    "id": "mang-chuoi",
    "name": "Mảng & Chuỗi",
    "short": "Mảng/Chuỗi"
  },
  {
    "id": "file-upload",
    "name": "File & Upload",
    "short": "File/Upload"
  },
  {
    "id": "mysql",
    "name": "MySQL, MySQLi & PDO",
    "short": "MySQL"
  },
  {
    "id": "session",
    "name": "Session, Cookie & Layout",
    "short": "Session"
  }
];

window.PHP_QUESTIONS = [
  {
    "id": 1,
    "tt": 2,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã PHP sau sẽ in ra kết quả gì?"
      },
      {
        "type": "code",
        "value": "<?php\n$x = print(\"Hello\");\necho $x;\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Hello",
        "multiline": false
      },
      "B": {
        "text": "Hello1",
        "multiline": false
      },
      "C": {
        "text": "1",
        "multiline": false
      },
      "D": {
        "text": "Báo lỗi",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "print(\"Hello\") in \"Hello\" và trả về 1; sau đó echo $x in tiếp 1 -> \"Hello1\".",
    "note": "",
    "searchText": "câu 1 tt 2 đoạn mã php sau sẽ in ra kết quả gì?\n  <?php\n         $x = print(\"hello\");\n         echo $x;\n   ?> hello hello1 1 báo lỗi print(\"hello\") in \"hello\" và trả về 1; sau đó echo $x in tiếp 1 -> \"hello1\". "
  },
  {
    "id": 2,
    "tt": 6,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Trong PHP, biến cục bộ được khai báo bên trong một hàm sẽ bị hủy khi nào?"
      }
    ],
    "options": {
      "A": {
        "text": "Khi script kết thúc",
        "multiline": false
      },
      "B": {
        "text": "Khi hàm thực thi xong",
        "multiline": false
      },
      "C": {
        "text": "Khi gọi lại hàm lần tiếp theo",
        "multiline": false
      },
      "D": {
        "text": "Không bao giờ bị hủy",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "Biến cục bộ chỉ tồn tại trong phạm vi hàm và bị hủy khi hàm thực thi xong.",
    "note": "",
    "searchText": "câu 2 tt 6 trong php, biến cục bộ được khai báo bên trong một hàm sẽ bị hủy khi nào? khi script kết thúc khi hàm thực thi xong khi gọi lại hàm lần tiếp theo không bao giờ bị hủy biến cục bộ chỉ tồn tại trong phạm vi hàm và bị hủy khi hàm thực thi xong. "
  },
  {
    "id": 3,
    "tt": 7,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Điểm khác biệt chính giữa echo và print trong PHP là gì?"
      }
    ],
    "options": {
      "A": {
        "text": "echo trả về giá trị, còn print không trả về giá trị",
        "multiline": false
      },
      "B": {
        "text": "echo chỉ in được một chuỗi, còn print in được nhiều chuỗi",
        "multiline": false
      },
      "C": {
        "text": "print nhanh hơn echo",
        "multiline": false
      },
      "D": {
        "text": "print trả về giá trị 1, còn echo không trả về giá trị",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": true,
    "explanation": "print trả về giá trị 1 (dùng được trong biểu thức), echo không trả về giá trị.",
    "note": "",
    "searchText": "câu 3 tt 7 điểm khác biệt chính giữa echo và print trong php là gì? echo trả về giá trị, còn print không trả về giá trị echo chỉ in được một chuỗi, còn print in được nhiều chuỗi print nhanh hơn echo print trả về giá trị 1, còn echo không trả về giá trị print trả về giá trị 1 (dùng được trong biểu thức), echo không trả về giá trị. "
  },
  {
    "id": 4,
    "tt": 10,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Trong PHP, hàm gettype($bien) dùng để làm gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Giá trị của biến",
        "multiline": false
      },
      "B": {
        "text": "Kiểu dữ liệu của biến",
        "multiline": false
      },
      "C": {
        "text": "Tên của biến",
        "multiline": false
      },
      "D": {
        "text": "Địa chỉ bộ nhớ của biến",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "gettype($bien) trả về chuỗi tên kiểu dữ liệu của biến.",
    "note": "",
    "searchText": "câu 4 tt 10 trong php, hàm gettype($bien) dùng để làm gì? giá trị của biến kiểu dữ liệu của biến tên của biến địa chỉ bộ nhớ của biến gettype($bien) trả về chuỗi tên kiểu dữ liệu của biến. "
  },
  {
    "id": 5,
    "tt": 11,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Giá trị của"
      },
      {
        "type": "code",
        "value": "<?php\n$a = 5; echo $a++;\n?>"
      },
      {
        "type": "text",
        "value": "là?"
      }
    ],
    "options": {
      "A": {
        "text": "4",
        "multiline": false
      },
      "B": {
        "text": "6",
        "multiline": false
      },
      "C": {
        "text": "7",
        "multiline": false
      },
      "D": {
        "text": "5",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": true,
    "explanation": "Toán tử hậu tố $a++ trả về giá trị cũ (5) trước khi tăng lên 6.",
    "note": "",
    "searchText": "câu 5 tt 11 giá trị của \n<?php\n $a = 5; echo $a++;\n ?> là? 4 6 7 5 toán tử hậu tố $a++ trả về giá trị cũ (5) trước khi tăng lên 6. "
  },
  {
    "id": 6,
    "tt": 13,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Phép gán mở rộng $a += 3; tương đương với?"
      }
    ],
    "options": {
      "A": {
        "text": "$a = $a * 3",
        "multiline": false
      },
      "B": {
        "text": "$a = $a + 3",
        "multiline": false
      },
      "C": {
        "text": "$a = 4",
        "multiline": false
      },
      "D": {
        "text": "$a = $a . 3",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "Toán tử gán cộng $a += 3 tương đương $a = $a + 3.",
    "note": "",
    "searchText": "câu 6 tt 13 phép gán mở rộng $a += 3; tương đương với? $a = $a * 3 $a = $a + 3 $a = 4 $a = $a . 3 toán tử gán cộng $a += 3 tương đương $a = $a + 3. "
  },
  {
    "id": 7,
    "tt": 15,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Hàm settype($bien, \"int\") có tác dụng?"
      }
    ],
    "options": {
      "A": {
        "text": "Xóa biến",
        "multiline": false
      },
      "B": {
        "text": "Ép kiểu số nguyên",
        "multiline": false
      },
      "C": {
        "text": "Tạo hằng số",
        "multiline": false
      },
      "D": {
        "text": "Xóa kiểu dữ liệu int",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "settype($bien, \"int\") chuyển đổi (ép kiểu) biến sang số nguyên.",
    "note": "",
    "searchText": "câu 7 tt 15 hàm settype($bien, \"int\") có tác dụng? xóa biến ép kiểu số nguyên tạo hằng số xóa kiểu dữ liệu int settype($bien, \"int\") chuyển đổi (ép kiểu) biến sang số nguyên. "
  },
  {
    "id": 8,
    "tt": 18,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Điều gì xảy ra nếu bạn không có lệnh break trong cấu trúc switch?"
      }
    ],
    "options": {
      "A": {
        "text": "Chương trình sẽ dừng lại.",
        "multiline": false
      },
      "B": {
        "text": "Chương trình sẽ không chạy được.",
        "multiline": false
      },
      "C": {
        "text": "Không có gì xảy ra, chương trình không bị ảnh hưởng",
        "multiline": false
      },
      "D": {
        "text": "Các case tiếp theo sẽ được thực thi",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": true,
    "explanation": "Thiếu break khiến switch tiếp tục chạy các case phía dưới (fall-through).",
    "note": "",
    "searchText": "câu 8 tt 18 điều gì xảy ra nếu bạn không có lệnh break trong cấu trúc switch? chương trình sẽ dừng lại. chương trình sẽ không chạy được. không có gì xảy ra, chương trình không bị ảnh hưởng các case tiếp theo sẽ được thực thi thiếu break khiến switch tiếp tục chạy các case phía dưới (fall-through). "
  },
  {
    "id": 9,
    "tt": 20,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Trong PHP, cú pháp đúng của vòng lặp for là gì?"
      }
    ],
    "options": {
      "A": {
        "text": "for ($i = 0; $i < 10; $i++) { echo $i; }",
        "multiline": false
      },
      "B": {
        "text": "for $i = 0; $i < 10; $i++ { echo $i; }",
        "multiline": false
      },
      "C": {
        "text": "for ($i = 0, $i < 10, $i++) { echo $i; }",
        "multiline": false
      },
      "D": {
        "text": "for ($i = 0; $i < 10; $i++); { echo $i; }",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": true,
    "explanation": "Cú pháp for chuẩn dùng dấu chấm phẩy (;) ngăn 3 biểu thức trong ngoặc đơn.",
    "note": "",
    "searchText": "câu 9 tt 20 trong php, cú pháp đúng của vòng lặp for là gì? for ($i = 0; $i < 10; $i++) { echo $i; } for $i = 0; $i < 10; $i++ { echo $i; } for ($i = 0, $i < 10, $i++) { echo $i; } for ($i = 0; $i < 10; $i++); { echo $i; } cú pháp for chuẩn dùng dấu chấm phẩy (;) ngăn 3 biểu thức trong ngoặc đơn. "
  },
  {
    "id": 10,
    "tt": 21,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Vòng lặp nào sẽ thực thi ít nhất một lần?"
      }
    ],
    "options": {
      "A": {
        "text": "While",
        "multiline": false
      },
      "B": {
        "text": "For",
        "multiline": false
      },
      "C": {
        "text": "foreach",
        "multiline": false
      },
      "D": {
        "text": "do while",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": true,
    "explanation": "do...while kiểm tra điều kiện sau thân vòng lặp nên luôn chạy ít nhất 1 lần.",
    "note": "",
    "searchText": "câu 10 tt 21 vòng lặp nào sẽ thực thi ít nhất một lần? while for foreach do while do...while kiểm tra điều kiện sau thân vòng lặp nên luôn chạy ít nhất 1 lần. "
  },
  {
    "id": 11,
    "tt": 22,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Biến"
      },
      {
        "type": "code",
        "value": "<?php\n$i = 0; while ($i < 5) {\necho $i; $i++; }\n?>"
      },
      {
        "type": "text",
        "value": "sẽ in ra?"
      }
    ],
    "options": {
      "A": {
        "text": "12345",
        "multiline": false
      },
      "B": {
        "text": "012345",
        "multiline": false
      },
      "C": {
        "text": "01234",
        "multiline": false
      },
      "D": {
        "text": "Không in ra gì hết",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": true,
    "explanation": "Vòng while in $i từ 0 đến 4 liền nhau -> 01234.",
    "note": "",
    "searchText": "câu 11 tt 22 biến <?php\n     $i = 0; while ($i < 5) { \n     echo $i; $i++; }\n    ?> sẽ in ra? 12345 012345 01234 không in ra gì hết vòng while in $i từ 0 đến 4 liền nhau -> 01234. "
  },
  {
    "id": 12,
    "tt": 23,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp nào sau đây là đúng để sử dụng vòng lặp foreach?"
      }
    ],
    "options": {
      "A": {
        "text": "foreach ($array => $value) { }",
        "multiline": false
      },
      "B": {
        "text": "foreach ($array in $value) { }",
        "multiline": false
      },
      "C": {
        "text": "foreach $array as $value { }",
        "multiline": false
      },
      "D": {
        "text": "foreach ($array as $value) { }",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": true,
    "explanation": "Cú pháp foreach chuẩn là foreach ($array as $value) { }.",
    "note": "",
    "searchText": "câu 12 tt 23 cú pháp nào sau đây là đúng để sử dụng vòng lặp foreach? foreach ($array => $value) { } foreach ($array in $value) { } foreach $array as $value { } foreach ($array as $value) { } cú pháp foreach chuẩn là foreach ($array as $value) { }. "
  },
  {
    "id": 13,
    "tt": 24,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Lệnh nào sau đây được sử dụng để tính tổng các số từ 1 đến 10 trong vòng lặp?"
      }
    ],
    "options": {
      "A": {
        "text": "<?php\n$tong=0\nfor ($i = 1; $i < 10; $tong += $i; $i++)\necho $tong\n?>",
        "multiline": true
      },
      "B": {
        "text": "<?php\n $tong=0;\nfor ($i = 1; $i <= 10; $i++)\n  { $tong += $i; }\necho $tong;\n?>",
        "multiline": true
      },
      "C": {
        "text": "<?php\n$tong = 0;\nwhile ($i <= 10)\n    { $tong += $i; }\necho $tong;\n?>",
        "multiline": true
      },
      "D": {
        "text": "<?php\n$tong = 0;\nwhile ($i <= 10; $i++)\n { $tong += $i; }\necho $tong\n?>",
        "multiline": true
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "A sai cú pháp for, C thiếu khởi tạo/tăng $i, D sai cú pháp while; chỉ B đúng.",
    "note": "",
    "searchText": "câu 13 tt 24 lệnh nào sau đây được sử dụng để tính tổng các số từ 1 đến 10 trong vòng lặp? <?php\n$tong=0\nfor ($i = 1; $i < 10; $tong += $i; $i++)\necho $tong\n?> <?php\n $tong=0;\nfor ($i = 1; $i <= 10; $i++)\n  { $tong += $i; }\necho $tong;\n?> <?php\n$tong = 0;\nwhile ($i <= 10)\n    { $tong += $i; }\necho $tong;\n?> <?php\n$tong = 0;\nwhile ($i <= 10; $i++)\n { $tong += $i; }\necho $tong\n?> a sai cú pháp for, c thiếu khởi tạo/tăng $i, d sai cú pháp while; chỉ b đúng. "
  },
  {
    "id": 14,
    "tt": 25,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả khi thực thi đoạn mã này:"
      },
      {
        "type": "code",
        "value": "<?php\n$a = 4;\nswitch($a % 2) {\n    case 0: echo \"Chẵn\"; break;\n    case 1: echo \"Lẻ\"; break;\n }\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Không hiển thị",
        "multiline": false
      },
      "B": {
        "text": "Báo lỗi",
        "multiline": false
      },
      "C": {
        "text": "Chẵn",
        "multiline": false
      },
      "D": {
        "text": "Lẻ",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": true,
    "explanation": "4 % 2 bằng 0, rơi vào case 0 -> in \"Chẵn\".",
    "note": "",
    "searchText": "câu 14 tt 25 kết quả khi thực thi đoạn mã này:\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t$a = 4;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tswitch($a % 2) {\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    case 0: echo \"chẵn\"; break;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    case 1: echo \"lẻ\"; break;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t }\n?> không hiển thị báo lỗi chẵn lẻ 4 % 2 bằng 0, rơi vào case 0 -> in \"chẵn\". "
  },
  {
    "id": 15,
    "tt": 26,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Giá trị in ra của đoạn code sau là gì?"
      },
      {
        "type": "code",
        "value": "<?php\n$i = 0;\nwhile ($i < 3) {\n    echo $i;\n    $i++;\n}\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "123",
        "multiline": false
      },
      "B": {
        "text": "012",
        "multiline": false
      },
      "C": {
        "text": "0123",
        "multiline": false
      },
      "D": {
        "text": "0 1 2",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "In $i từ 0 đến 2 liền nhau không khoảng trắng -> 012.",
    "note": "",
    "searchText": "câu 15 tt 26 giá trị in ra của đoạn code sau là gì?\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t$i = 0;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\twhile ($i < 3) {\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    echo $i;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    $i++;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t}\n?> 123 012 0123 0 1 2 in $i từ 0 đến 2 liền nhau không khoảng trắng -> 012. "
  },
  {
    "id": 16,
    "tt": 27,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả của đoạn code này là?"
      },
      {
        "type": "code",
        "value": "<?php\nfor($i=1; $i<=5; $i++) {\n    if($i == 3) break;\n    echo $i;\n}\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "12345",
        "multiline": false
      },
      "B": {
        "text": "12",
        "multiline": false
      },
      "C": {
        "text": "123",
        "multiline": false
      },
      "D": {
        "text": "345",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "Khi $i == 3 lệnh break thoát vòng lặp nên chỉ in 1 và 2 -> 12.",
    "note": "",
    "searchText": "câu 16 tt 27 kết quả của đoạn code này là?\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tfor($i=1; $i<=5; $i++) {\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    if($i == 3) break;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    echo $i;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t}\n?> 12345 12 123 345 khi $i == 3 lệnh break thoát vòng lặp nên chỉ in 1 và 2 -> 12. "
  },
  {
    "id": 17,
    "tt": 28,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã sau in ra gì?"
      },
      {
        "type": "code",
        "value": "<?php\nfor($i=1; $i<=5; $i++) {\n    if($i == 3) continue;\n    echo $i;\n}\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "12345",
        "multiline": false
      },
      "B": {
        "text": "1234",
        "multiline": false
      },
      "C": {
        "text": "1245",
        "multiline": false
      },
      "D": {
        "text": "125",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": true,
    "explanation": "Khi $i == 3 lệnh continue bỏ qua bước hiện tại nên in 1, 2, 4, 5 -> 1245.",
    "note": "",
    "searchText": "câu 17 tt 28 đoạn mã sau in ra gì?\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tfor($i=1; $i<=5; $i++) {\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    if($i == 3) continue;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    echo $i;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t}\n?> 12345 1234 1245 125 khi $i == 3 lệnh continue bỏ qua bước hiện tại nên in 1, 2, 4, 5 -> 1245. "
  },
  {
    "id": 18,
    "tt": 29,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code sau thực thi mấy lần?"
      },
      {
        "type": "code",
        "value": "<?php\n$i = 10;\ndo {\n    echo $i;\n    $i++;\n} while ($i < 10);\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Không lần nào",
        "multiline": false
      },
      "B": {
        "text": "Vô hạn lần",
        "multiline": false
      },
      "C": {
        "text": "Một lần",
        "multiline": false
      },
      "D": {
        "text": "Hai lần",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": true,
    "explanation": "do...while chạy thân 1 lần ($i=10), tăng lên 11 rồi mới thấy 11 < 10 sai -> 1 lần.",
    "note": "",
    "searchText": "câu 18 tt 29 đoạn code sau thực thi mấy lần?\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t$i = 10;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tdo {\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    echo $i;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    $i++;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t} while ($i < 10);\n?> không lần nào vô hạn lần một lần hai lần do...while chạy thân 1 lần ($i=10), tăng lên 11 rồi mới thấy 11 < 10 sai -> 1 lần. "
  },
  {
    "id": 19,
    "tt": 30,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả đoạn mã sau?"
      },
      {
        "type": "code",
        "value": "<?php\nfor($i=1; $i<=3; $i++) {\n    for($j=1; $j<=2; $j++) {\n        echo $i.$j.\" \";\n    }\n}\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "11 12 13 21 22 23",
        "multiline": false
      },
      "B": {
        "text": "11 12 21 22 31 32",
        "multiline": false
      },
      "C": {
        "text": "11 12 13 14",
        "multiline": false
      },
      "D": {
        "text": "12 22 32",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "$i chạy 1..3, với mỗi $i thì $j chạy 1..2 -> 11 12 21 22 31 32.",
    "note": "",
    "searchText": "câu 19 tt 30 kết quả đoạn mã sau?\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tfor($i=1; $i<=3; $i++) {\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    for($j=1; $j<=2; $j++) {\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t        echo $i.$j.\" \";\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    }\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t}\n?> 11 12 13 21 22 23 11 12 21 22 31 32 11 12 13 14 12 22 32 $i chạy 1..3, với mỗi $i thì $j chạy 1..2 -> 11 12 21 22 31 32. "
  },
  {
    "id": 20,
    "tt": 31,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Trong HTML, thuộc tính nào của thẻ <form> dùng để chỉ định địa chỉ nhận dữ liệu khi form được gửi?"
      }
    ],
    "options": {
      "A": {
        "text": "action",
        "multiline": false
      },
      "B": {
        "text": "method",
        "multiline": false
      },
      "C": {
        "text": "target",
        "multiline": false
      },
      "D": {
        "text": "name",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": true,
    "explanation": "Thuộc tính action chỉ định URL nhận dữ liệu form; method là phương thức gửi.",
    "note": "",
    "searchText": "câu 20 tt 31 trong html, thuộc tính nào của thẻ <form> dùng để chỉ định địa chỉ nhận dữ liệu khi form được gửi? action method target name thuộc tính action chỉ định url nhận dữ liệu form; method là phương thức gửi. "
  },
  {
    "id": 21,
    "tt": 34,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả của đoạn mã sau là gì?"
      },
      {
        "type": "code",
        "value": "<?php\n $x = 2;\n switch ($x) {\n    case 1:\n        echo \"One \";\n    case 2:\n        echo \"Two \";\n    case 3:\n        echo \"Three\";\n}\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "One",
        "multiline": false
      },
      "B": {
        "text": "Two Three",
        "multiline": false
      },
      "C": {
        "text": "Two",
        "multiline": false
      },
      "D": {
        "text": "One Two Three",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "Không có break: từ case 2 in \"Two \", rơi tiếp sang case 3 in \"Three\" -> \"Two Three\".",
    "note": "",
    "searchText": "câu 21 tt 34 kết quả của đoạn mã sau là gì?\n<?php\n $x = 2;\n switch ($x) {\n    case 1:\n        echo \"one \";\n    case 2:\n        echo \"two \";\n    case 3:\n        echo \"three\";\n}\n?> one two three two one two three không có break: từ case 2 in \"two \", rơi tiếp sang case 3 in \"three\" -> \"two three\". "
  },
  {
    "id": 22,
    "tt": 36,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Để kiểm tra một biến đã được gửi qua POST hay chưa, dùng lệnh?"
      }
    ],
    "options": {
      "A": {
        "text": "isset($_POST[‘name’])",
        "multiline": false
      },
      "B": {
        "text": "check($_POST[‘name’])",
        "multiline": false
      },
      "C": {
        "text": "isset(POST[‘name’])",
        "multiline": false
      },
      "D": {
        "text": "ifexists($_POST[‘name’])",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": true,
    "explanation": "Dùng isset($_POST['name']) để kiểm tra khóa đã được gửi qua POST.",
    "note": "",
    "searchText": "câu 22 tt 36 để kiểm tra một biến đã được gửi qua post hay chưa, dùng lệnh? isset($_post[‘name’]) check($_post[‘name’]) isset(post[‘name’]) ifexists($_post[‘name’]) dùng isset($_post['name']) để kiểm tra khóa đã được gửi qua post. "
  },
  {
    "id": 23,
    "tt": 38,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Chức năng của nút reset trong form HTML là gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Gửi dữ liệu người dùng đến máy chủ",
        "multiline": false
      },
      "B": {
        "text": "Xóa toàn bộ dữ liệu người dùng đã nhập",
        "multiline": false
      },
      "C": {
        "text": "Đưa các trường nhập về giá trị ban đầu (mặc định)",
        "multiline": false
      },
      "D": {
        "text": "Tải lại toàn bộ trang web hiện tại",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": true,
    "explanation": "Theo chuẩn HTML, nút reset đưa các trường về giá trị ban đầu (mặc định).",
    "note": "",
    "searchText": "câu 23 tt 38 chức năng của nút reset trong form html là gì? gửi dữ liệu người dùng đến máy chủ xóa toàn bộ dữ liệu người dùng đã nhập đưa các trường nhập về giá trị ban đầu (mặc định) tải lại toàn bộ trang web hiện tại theo chuẩn html, nút reset đưa các trường về giá trị ban đầu (mặc định). "
  },
  {
    "id": 24,
    "tt": 39,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Hàm filter_var($email, FILTER_VALIDATE_EMAIL) trong PHP trả về giá trị nào?"
      }
    ],
    "options": {
      "A": {
        "text": "Trả về chuỗi email nếu hợp lệ, ngược lại trả về FALSE",
        "multiline": false
      },
      "B": {
        "text": "Trả về TRUE nếu email hợp lệ, ngược lại FALSE",
        "multiline": false
      },
      "C": {
        "text": "Trả về chuỗi email đã được làm sạch",
        "multiline": false
      },
      "D": {
        "text": "Luôn trả về một chuỗi",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": true,
    "explanation": "filter_var trả về chuỗi email nếu hợp lệ, ngược lại trả về false (không phải true).",
    "note": "",
    "searchText": "câu 24 tt 39 hàm filter_var($email, filter_validate_email) trong php trả về giá trị nào? trả về chuỗi email nếu hợp lệ, ngược lại trả về false trả về true nếu email hợp lệ, ngược lại false trả về chuỗi email đã được làm sạch luôn trả về một chuỗi filter_var trả về chuỗi email nếu hợp lệ, ngược lại trả về false (không phải true). "
  },
  {
    "id": 25,
    "tt": 40,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Lệnh nào dùng để kiểm tra xem một biến có tồn tại hay không trong PHP?"
      }
    ],
    "options": {
      "A": {
        "text": "isset()",
        "multiline": false
      },
      "B": {
        "text": "exists()",
        "multiline": false
      },
      "C": {
        "text": "check()",
        "multiline": false
      },
      "D": {
        "text": "empty()",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": true,
    "explanation": "isset() kiểm tra biến đã được khai báo và khác null.",
    "note": "",
    "searchText": "câu 25 tt 40 lệnh nào dùng để kiểm tra xem một biến có tồn tại hay không trong php? isset() exists() check() empty() isset() kiểm tra biến đã được khai báo và khác null. "
  },
  {
    "id": 26,
    "tt": 41,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Lệnh nào trong PHP dùng để xóa một biến?"
      }
    ],
    "options": {
      "A": {
        "text": "delete($variable);",
        "multiline": false
      },
      "B": {
        "text": "remove($variable);",
        "multiline": false
      },
      "C": {
        "text": "unset($variable);",
        "multiline": false
      },
      "D": {
        "text": "clear($variable);",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": true,
    "explanation": "unset($variable) dùng để hủy/xóa biến trong PHP.",
    "note": "",
    "searchText": "câu 26 tt 41 lệnh nào trong php dùng để xóa một biến? delete($variable); remove($variable); unset($variable); clear($variable); unset($variable) dùng để hủy/xóa biến trong php. "
  },
  {
    "id": 27,
    "tt": 42,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả đoạn code:"
      },
      {
        "type": "code",
        "value": "<?php\n<form method=\"GET\">\n<input type=\"text\" name=\"txt\">\n<input type=\"submit\">\n</form>\n?>"
      },
      {
        "type": "text",
        "value": "Khi gõ “Hello” và submit, URL sẽ có dạng nào? Giả sử file đang chạy là test.php"
      }
    ],
    "options": {
      "A": {
        "text": "/test.php",
        "multiline": false
      },
      "B": {
        "text": "/test.php?txt=Hello",
        "multiline": false
      },
      "C": {
        "text": "/test.php?Hello",
        "multiline": false
      },
      "D": {
        "text": "/test.php&txt=Hello",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "Form GET gắn cặp name=value lên query string -> /test.php?txt=Hello.",
    "note": "Lưu ý đề gốc đặt thẻ HTML <form> trong cặp <?php ... ?>; về ý nghĩa câu hỏi là URL của form GET.",
    "searchText": "câu 27 tt 42 kết quả đoạn code:\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<form method=\"get\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" name=\"txt\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<input type=\"submit\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t</form>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t?>\nkhi gõ “hello” và submit, url sẽ có dạng nào? giả sử file đang chạy là test.php /test.php /test.php?txt=hello /test.php?hello /test.php&txt=hello form get gắn cặp name=value lên query string -> /test.php?txt=hello. lưu ý đề gốc đặt thẻ html <form> trong cặp <?php ... ?>; về ý nghĩa câu hỏi là url của form get."
  },
  {
    "id": 28,
    "tt": 43,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả đoạn code:"
      },
      {
        "type": "code",
        "value": "<form method=\"POST\">\n    <input type=\"text\" name=\"ho\">\n    <input type=\"text\" name=\"ten\">\n    <input type=\"submit\">\n</form>"
      },
      {
        "type": "text",
        "value": "In được họ và tên với:"
      }
    ],
    "options": {
      "A": {
        "text": "$_GET[\"ho\"], $_GET[\"ten\"]",
        "multiline": false
      },
      "B": {
        "text": "$_FORM[\"ho\"], $_FORM[\"ten\"]",
        "multiline": false
      },
      "C": {
        "text": "$_SERVER[\"ho\"], $_SERVER[\"ten\"]",
        "multiline": false
      },
      "D": {
        "text": "$_POST[\"ho\"], $_POST[\"ten\"]",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Form dùng method=\"POST\" gửi dữ liệu vào mảng siêu toàn cục $_POST theo thuộc tính name.",
    "note": "",
    "searchText": "câu 28 tt 43 kết quả đoạn code:\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t  <form method=\"post\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    <input type=\"text\" name=\"ho\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    <input type=\"text\" name=\"ten\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    <input type=\"submit\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t  </form>\nin được họ và tên với: $_get[\"ho\"], $_get[\"ten\"] $_form[\"ho\"], $_form[\"ten\"] $_server[\"ho\"], $_server[\"ten\"] $_post[\"ho\"], $_post[\"ten\"]   form dùng method=\"post\" gửi dữ liệu vào mảng siêu toàn cục $_post theo thuộc tính name."
  },
  {
    "id": 29,
    "tt": 44,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Nếu thiếu method trong form, mặc định là?"
      }
    ],
    "options": {
      "A": {
        "text": "POST",
        "multiline": false
      },
      "B": {
        "text": "GET",
        "multiline": false
      },
      "C": {
        "text": "FILE",
        "multiline": false
      },
      "D": {
        "text": "SESSION",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Nếu thẻ <form> không khai báo thuộc tính method thì HTML mặc định là GET.",
    "note": "",
    "searchText": "câu 29 tt 44 nếu thiếu method trong form, mặc định là? post get file session   nếu thẻ <form> không khai báo thuộc tính method thì html mặc định là get."
  },
  {
    "id": 30,
    "tt": 45,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code này có đúng để upload file?"
      },
      {
        "type": "code",
        "value": "<?php\n<form method=\"POST\" enctype = \"multipart/form-data\">\n <input type=\"file\" name = \"fileupload\">\n <input type=\"submit\">\n</form>\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Thiếu action",
        "multiline": false
      },
      "B": {
        "text": "Thiếu name",
        "multiline": false
      },
      "C": {
        "text": "Thiếu enctype",
        "multiline": false
      },
      "D": {
        "text": "Đúng, đoạn code này upload file được",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Đã có đủ method=\"POST\", enctype=\"multipart/form-data\" và input type=\"file\" kèm name.",
    "note": "Lưu ý đề gốc đặt thẻ HTML <form> trong cặp <?php ... ?>; các thuộc tính upload file (POST, multipart/form-data, name) đều đủ.",
    "searchText": "câu 30 tt 45 đoạn code này có đúng để upload file?\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t  <form method=\"post\" enctype = \"multipart/form-data\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   <input type=\"file\" name = \"fileupload\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   <input type=\"submit\">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t  </form>\n?> thiếu action thiếu name thiếu enctype đúng, đoạn code này upload file được  lưu ý đề gốc đặt thẻ html <form> trong cặp <?php ... ?>; các thuộc tính upload file (post, multipart/form-data, name) đều đủ. đã có đủ method=\"post\", enctype=\"multipart/form-data\" và input type=\"file\" kèm name."
  },
  {
    "id": 31,
    "tt": 46,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Cho đoạn code sau:"
      },
      {
        "type": "code",
        "value": "<?php\n$x = 10;\nunset($x);\necho $x;\n?>"
      },
      {
        "type": "text",
        "value": "Hỏi: Kết quả là gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Lỗi (undefined variable)",
        "multiline": false
      },
      "B": {
        "text": "10",
        "multiline": false
      },
      "C": {
        "text": "NULL",
        "multiline": false
      },
      "D": {
        "text": "0",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Sau unset($x), biến $x không còn tồn tại nên echo $x phát cảnh báo undefined variable.",
    "note": "",
    "searchText": "câu 31 tt 46 cho đoạn code sau: \n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t    $x = 10;\n    unset($x);\n    echo $x;\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t?>\nhỏi: kết quả là gì? lỗi (undefined variable) 10 null 0   sau unset($x), biến $x không còn tồn tại nên echo $x phát cảnh báo undefined variable."
  },
  {
    "id": 32,
    "tt": 47,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Mảng trong PHP là gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Một biến đơn giản",
        "multiline": false
      },
      "B": {
        "text": "Một loại biến đặc biệt lưu trữ nhiều giá trị",
        "multiline": false
      },
      "C": {
        "text": "Một hàm có nhiều tham số",
        "multiline": false
      },
      "D": {
        "text": "Một kiểu dữ liệu duy nhất",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Mảng (array) là biến đặc biệt chứa nhiều giá trị dưới các chỉ số (số hoặc khóa chuỗi).",
    "note": "",
    "searchText": "câu 32 tt 47 mảng trong php là gì? một biến đơn giản một loại biến đặc biệt lưu trữ nhiều giá trị một hàm có nhiều tham số một kiểu dữ liệu duy nhất   mảng (array) là biến đặc biệt chứa nhiều giá trị dưới các chỉ số (số hoặc khóa chuỗi)."
  },
  {
    "id": 33,
    "tt": 49,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Để khai báo một mảng có chỉ số kiểu associative, cú pháp nào là đúng?"
      }
    ],
    "options": {
      "A": {
        "text": "$mang = array(\"value1\" => \"key1\");",
        "multiline": false
      },
      "B": {
        "text": "$mang = array(\"key1\" => \"value1\");",
        "multiline": false
      },
      "C": {
        "text": "$mang = array(key1 => value1);",
        "multiline": false
      },
      "D": {
        "text": "$mang = (\"key1\" => \"value1\");",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Mảng kết hợp dùng cú pháp \"khóa\" => \"giá trị\" đặt trong array(...) hoặc [...].",
    "note": "",
    "searchText": "câu 33 tt 49 để khai báo một mảng có chỉ số kiểu associative, cú pháp nào là đúng? $mang = array(\"value1\" => \"key1\"); $mang = array(\"key1\" => \"value1\"); $mang = array(key1 => value1); $mang = (\"key1\" => \"value1\");   mảng kết hợp dùng cú pháp \"khóa\" => \"giá trị\" đặt trong array(...) hoặc [...]."
  },
  {
    "id": 34,
    "tt": 51,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Hàm nào trong PHP được sử dụng để nối các phần tử của mảng thành chuỗi?"
      }
    ],
    "options": {
      "A": {
        "text": "explode()",
        "multiline": false
      },
      "B": {
        "text": "merge()",
        "multiline": false
      },
      "C": {
        "text": "concatenate()",
        "multiline": false
      },
      "D": {
        "text": "implode()",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "implode() nối các phần tử mảng thành chuỗi; explode() làm ngược lại (tách chuỗi thành mảng).",
    "note": "",
    "searchText": "câu 34 tt 51 hàm nào trong php được sử dụng để nối các phần tử của mảng thành chuỗi? explode() merge() concatenate() implode()   implode() nối các phần tử mảng thành chuỗi; explode() làm ngược lại (tách chuỗi thành mảng)."
  },
  {
    "id": 35,
    "tt": 52,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp nào là đúng để tạo một mảng hai chiều?"
      }
    ],
    "options": {
      "A": {
        "text": "$mang = array(array(1, 2), array(3, 4));",
        "multiline": false
      },
      "B": {
        "text": "$mang = array(1, 2, 3, 4);",
        "multiline": false
      },
      "C": {
        "text": "$mang = array(1 => array(2, 3));",
        "multiline": false
      },
      "D": {
        "text": "Cả A và C đều đúng",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Cả array(array(1,2), array(3,4)) và array(1 => array(2,3)) đều tạo mảng 2 chiều hợp lệ.",
    "note": "",
    "searchText": "câu 35 tt 52 cú pháp nào là đúng để tạo một mảng hai chiều? $mang = array(array(1, 2), array(3, 4)); $mang = array(1, 2, 3, 4); $mang = array(1 => array(2, 3)); cả a và c đều đúng   cả array(array(1,2), array(3,4)) và array(1 => array(2,3)) đều tạo mảng 2 chiều hợp lệ."
  },
  {
    "id": 36,
    "tt": 53,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Hàm array_pop() dùng để?"
      }
    ],
    "options": {
      "A": {
        "text": "Xóa phần tử đầu của mảng",
        "multiline": false
      },
      "B": {
        "text": "Xóa phần tử cuối của mảng",
        "multiline": false
      },
      "C": {
        "text": "Xóa tất cả các phần tử của mảng",
        "multiline": false
      },
      "D": {
        "text": "Thêm phần tử vào mảng",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "array_pop() loại bỏ và trả về phần tử cuối cùng của mảng (array_shift() xóa phần tử đầu).",
    "note": "",
    "searchText": "câu 36 tt 53 hàm array_pop() dùng để? xóa phần tử đầu của mảng xóa phần tử cuối của mảng xóa tất cả các phần tử của mảng thêm phần tử vào mảng   array_pop() loại bỏ và trả về phần tử cuối cùng của mảng (array_shift() xóa phần tử đầu)."
  },
  {
    "id": 37,
    "tt": 54,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Hàm str_replace(\"PHP\",\"Web\",\"PHP học PHP\") trả về?"
      }
    ],
    "options": {
      "A": {
        "text": "Web học Web",
        "multiline": false
      },
      "B": {
        "text": "PHP học PHP",
        "multiline": false
      },
      "C": {
        "text": "PHP học Web",
        "multiline": false
      },
      "D": {
        "text": "Web học PHP",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "str_replace() thay thế mọi lần xuất hiện của \"PHP\" bằng \"Web\" -> \"Web học Web\".",
    "note": "",
    "searchText": "câu 37 tt 54 hàm str_replace(\"php\",\"web\",\"php học php\") trả về? web học web php học php php học web web học php   str_replace() thay thế mọi lần xuất hiện của \"php\" bằng \"web\" -> \"web học web\"."
  },
  {
    "id": 38,
    "tt": 56,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Hàm nào sẽ trả về số từ trong một chuỗi?"
      }
    ],
    "options": {
      "A": {
        "text": "word_count()",
        "multiline": false
      },
      "B": {
        "text": "length_words()",
        "multiline": false
      },
      "C": {
        "text": "str_word_count()",
        "multiline": false
      },
      "D": {
        "text": "count_words()",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "str_word_count() đếm số từ có trong một chuỗi ký tự.",
    "note": "",
    "searchText": "câu 38 tt 56 hàm nào sẽ trả về số từ trong một chuỗi? word_count() length_words() str_word_count() count_words()   str_word_count() đếm số từ có trong một chuỗi ký tự."
  },
  {
    "id": 39,
    "tt": 57,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã sau trả về?"
      },
      {
        "type": "code",
        "value": "<?php\n$arr = array(1, 2, 3);\narray_push($arr, 4);\necho $arr[3];\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "1",
        "multiline": false
      },
      "B": {
        "text": "4",
        "multiline": false
      },
      "C": {
        "text": "2",
        "multiline": false
      },
      "D": {
        "text": "3",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "array_push($arr, 4) thêm 4 vào cuối (chỉ số 3), nên echo $arr[3] in ra 4.",
    "note": "",
    "searchText": "câu 39 tt 57 đoạn mã sau trả về?\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   $arr = array(1, 2, 3);\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   array_push($arr, 4);\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   echo $arr[3];\n?> 1 4 2 3   array_push($arr, 4) thêm 4 vào cuối (chỉ số 3), nên echo $arr[3] in ra 4."
  },
  {
    "id": 40,
    "tt": 58,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Giá trị trả về của đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n$str = \"Hello World\";\necho substr($str, 0, 5);\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "World",
        "multiline": false
      },
      "B": {
        "text": "Hello World",
        "multiline": false
      },
      "C": {
        "text": "ello",
        "multiline": false
      },
      "D": {
        "text": "Hello",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "substr($str, 0, 5) cắt 5 ký tự bắt đầu từ vị trí 0 của \"Hello World\" -> \"Hello\".",
    "note": "",
    "searchText": "câu 40 tt 58 giá trị trả về của đoạn mã:\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   $str = \"hello world\";\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   echo substr($str, 0, 5);\n?> world hello world ello hello   substr($str, 0, 5) cắt 5 ký tự bắt đầu từ vị trí 0 của \"hello world\" -> \"hello\"."
  },
  {
    "id": 41,
    "tt": 59,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả đoạn code:"
      },
      {
        "type": "code",
        "value": "<?php\n$arr = array(\"ten\"=>\"Nam\",\"tuoi\"=>20);\necho count($arr);\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "1",
        "multiline": false
      },
      "B": {
        "text": "2",
        "multiline": false
      },
      "C": {
        "text": "3",
        "multiline": false
      },
      "D": {
        "text": "4",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "count($arr) đếm tổng số phần tử trong mảng; mảng có 2 cặp khóa-giá trị -> 2.",
    "note": "",
    "searchText": "câu 41 tt 59 kết quả đoạn code:\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<?php\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   $arr = array(\"ten\"=>\"nam\",\"tuoi\"=>20);\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t   echo count($arr);\n?> 1 2 3 4   count($arr) đếm tổng số phần tử trong mảng; mảng có 2 cặp khóa-giá trị -> 2."
  },
  {
    "id": 42,
    "tt": 61,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Hàm nào kiểm tra file hoặc thư mục có tồn tại?"
      }
    ],
    "options": {
      "A": {
        "text": "file_exist()",
        "multiline": false
      },
      "B": {
        "text": "is_exist()",
        "multiline": false
      },
      "C": {
        "text": "file_exists()",
        "multiline": false
      },
      "D": {
        "text": "isset()",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "file_exists() kiểm tra xem đường dẫn file hoặc thư mục có tồn tại hay không.",
    "note": "",
    "searchText": "câu 42 tt 61 hàm nào kiểm tra file hoặc thư mục có tồn tại? file_exist() is_exist() file_exists() isset()   file_exists() kiểm tra xem đường dẫn file hoặc thư mục có tồn tại hay không."
  },
  {
    "id": 43,
    "tt": 64,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp nào là đúng để mở một file trong chế độ đọc?"
      }
    ],
    "options": {
      "A": {
        "text": "fopen(\"file.txt\", \"r\")",
        "multiline": false
      },
      "B": {
        "text": "fopen(\"file.txt\", \"w\")",
        "multiline": false
      },
      "C": {
        "text": "fopen(\"file.txt\", \"a\")",
        "multiline": false
      },
      "D": {
        "text": "fopen(\"file.txt\", \"x\")",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Chế độ \"r\" (read) mở file chỉ để đọc; \"w\" ghi đè, \"a\" ghi nối, \"x\" tạo file mới.",
    "note": "",
    "searchText": "câu 43 tt 64 cú pháp nào là đúng để mở một file trong chế độ đọc? fopen(\"file.txt\", \"r\") fopen(\"file.txt\", \"w\") fopen(\"file.txt\", \"a\") fopen(\"file.txt\", \"x\")   chế độ \"r\" (read) mở file chỉ để đọc; \"w\" ghi đè, \"a\" ghi nối, \"x\" tạo file mới."
  },
  {
    "id": 44,
    "tt": 66,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Đường dẫn ../file.php là kiểu đường dẫn gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Tuyệt đối",
        "multiline": false
      },
      "B": {
        "text": "Tương đối",
        "multiline": false
      },
      "C": {
        "text": "Nội bộ",
        "multiline": false
      },
      "D": {
        "text": "Mã hóa",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Dấu ../ trỏ ngược lên thư mục cha so với vị trí hiện tại nên là đường dẫn tương đối.",
    "note": "",
    "searchText": "câu 44 tt 66 đường dẫn ../file.php là kiểu đường dẫn gì? tuyệt đối tương đối nội bộ mã hóa   dấu ../ trỏ ngược lên thư mục cha so với vị trí hiện tại nên là đường dẫn tương đối."
  },
  {
    "id": 45,
    "tt": 67,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Hàm basename() trả về?"
      }
    ],
    "options": {
      "A": {
        "text": "Tên file",
        "multiline": false
      },
      "B": {
        "text": "Đường dẫn thư mục",
        "multiline": false
      },
      "C": {
        "text": "Phần mở rộng file",
        "multiline": false
      },
      "D": {
        "text": "Dung lượng file",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "basename() tách và trả về phần tên file cuối cùng trong một đường dẫn.",
    "note": "",
    "searchText": "câu 45 tt 67 hàm basename() trả về? tên file đường dẫn thư mục phần mở rộng file dung lượng file   basename() tách và trả về phần tên file cuối cùng trong một đường dẫn."
  },
  {
    "id": 46,
    "tt": 68,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Hàm getimagesize() dùng để?"
      }
    ],
    "options": {
      "A": {
        "text": "Di chuyển file",
        "multiline": false
      },
      "B": {
        "text": "Đổi tên file",
        "multiline": false
      },
      "C": {
        "text": "Xóa ảnh",
        "multiline": false
      },
      "D": {
        "text": "Đọc thông tin ảnh",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "getimagesize() đọc kích thước (rộng, cao), loại MIME và thông tin của file ảnh.",
    "note": "",
    "searchText": "câu 46 tt 68 hàm getimagesize() dùng để? di chuyển file đổi tên file xóa ảnh đọc thông tin ảnh   getimagesize() đọc kích thước (rộng, cao), loại mime và thông tin của file ảnh."
  },
  {
    "id": 47,
    "tt": 69,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "$_FILES['upload']['tmp_name'] chứa?"
      }
    ],
    "options": {
      "A": {
        "text": "Tên file",
        "multiline": false
      },
      "B": {
        "text": "Đường dẫn file tạm",
        "multiline": false
      },
      "C": {
        "text": "Dung lượng",
        "multiline": false
      },
      "D": {
        "text": "Kiểu file",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "tmp_name chứa đường dẫn tạm trên máy chủ nơi PHP lưu file vừa upload.",
    "note": "",
    "searchText": "câu 47 tt 69 $_files['upload']['tmp_name'] chứa? tên file đường dẫn file tạm dung lượng kiểu file   tmp_name chứa đường dẫn tạm trên máy chủ nơi php lưu file vừa upload."
  },
  {
    "id": 48,
    "tt": 71,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp nào là đúng để di chuyển file đã upload đến thư mục đích?"
      }
    ],
    "options": {
      "A": {
        "text": "move_uploaded_file($tmp_name, $destination)",
        "multiline": false
      },
      "B": {
        "text": "upload_file($tmp_name, $destination)",
        "multiline": false
      },
      "C": {
        "text": "transfer_file($tmp_name, $destination)",
        "multiline": false
      },
      "D": {
        "text": "file_move($tmp_name, $destination)",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "move_uploaded_file() kiểm tra file hợp lệ rồi di chuyển từ vị trí tạm đến thư mục đích.",
    "note": "",
    "searchText": "câu 48 tt 71 cú pháp nào là đúng để di chuyển file đã upload đến thư mục đích? move_uploaded_file($tmp_name, $destination) upload_file($tmp_name, $destination) transfer_file($tmp_name, $destination) file_move($tmp_name, $destination)   move_uploaded_file() kiểm tra file hợp lệ rồi di chuyển từ vị trí tạm đến thư mục đích."
  },
  {
    "id": 49,
    "tt": 72,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Upload nhiều file cùng lúc cần tên input dạng?"
      }
    ],
    "options": {
      "A": {
        "text": "name=\"file[]\"",
        "multiline": false
      },
      "B": {
        "text": "name=\"file\"[]",
        "multiline": false
      },
      "C": {
        "text": "name=\"files\"[]",
        "multiline": false
      },
      "D": {
        "text": "name=\"file\"",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Thêm cặp ngoặc vuông [] vào cuối thuộc tính name để PHP gom nhiều file thành mảng.",
    "note": "",
    "searchText": "câu 49 tt 72 upload nhiều file cùng lúc cần tên input dạng? name=\"file[]\" name=\"file\"[] name=\"files\"[] name=\"file\"   thêm cặp ngoặc vuông [] vào cuối thuộc tính name để php gom nhiều file thành mảng."
  },
  {
    "id": 50,
    "tt": 73,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả đoạn code:"
      },
      {
        "type": "code",
        "value": "<?php\n$path = \"image.png\";\necho basename($path, \".png\");\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "image",
        "multiline": false
      },
      "B": {
        "text": "image.png",
        "multiline": false
      },
      "C": {
        "text": ".png",
        "multiline": false
      },
      "D": {
        "text": "path",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Tham số thứ 2 của basename() giúp cắt bỏ phần đuôi \".png\" khỏi tên file -> \"image\".",
    "note": "",
    "searchText": "câu 50 tt 73 kết quả đoạn code:\n<?php\n  $path = \"image.png\";\n  echo basename($path, \".png\");\n?> image image.png .png path   tham số thứ 2 của basename() giúp cắt bỏ phần đuôi \".png\" khỏi tên file -> \"image\"."
  },
  {
    "id": 51,
    "tt": 74,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả đoạn code:"
      },
      {
        "type": "code",
        "value": "<?php\n$file = fopen(\"test.txt\", \"w\");\nfwrite($file, \"PHP\");\nfclose($file);\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Tạo file và ghi chữ PHP",
        "multiline": false
      },
      "B": {
        "text": "Xóa các chữ PHP có trong file",
        "multiline": false
      },
      "C": {
        "text": "Đọc file và tìm chữ PHP xóa",
        "multiline": false
      },
      "D": {
        "text": "Copy file thành 1 file mới tên PHP",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Mở file \"test.txt\" ở chế độ \"w\" (tạo mới hoặc ghi đè), ghi chuỗi \"PHP\" rồi đóng file.",
    "note": "",
    "searchText": "câu 51 tt 74 kết quả đoạn code:\n<?php\n   $file = fopen(\"test.txt\", \"w\");\n   fwrite($file, \"php\");\n   fclose($file);\n?> tạo file và ghi chữ php xóa các chữ php có trong file đọc file và tìm chữ php xóa copy file thành 1 file mới tên php   mở file \"test.txt\" ở chế độ \"w\" (tạo mới hoặc ghi đè), ghi chuỗi \"php\" rồi đóng file."
  },
  {
    "id": 52,
    "tt": 75,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code sau có ý nghĩa gì?"
      },
      {
        "type": "code",
        "value": "foreach($_FILES['file']['error'] as $key => $error){\n    if($error == 0){\n       move_uploaded_file($_FILES['file']['tmp_name'][$key], \"upload/\".$_FILES['file']['name'][$key]);\n    }\n}"
      }
    ],
    "options": {
      "A": {
        "text": "Upload 1 file",
        "multiline": false
      },
      "B": {
        "text": "Không có ý nghĩa và tác dụng gì cả.",
        "multiline": false
      },
      "C": {
        "text": "Upload nhiều file",
        "multiline": false
      },
      "D": {
        "text": "Copy 1 hoặc nhiều file",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Vòng foreach duyệt qua mảng error của $_FILES để di chuyển từng file upload thành công.",
    "note": "",
    "searchText": "câu 52 tt 75 đoạn code sau có ý nghĩa gì?\n\nforeach($_files['file']['error'] as $key => $error){\n    if($error == 0){\n       move_uploaded_file($_files['file']['tmp_name'][$key], \"upload/\".$_files['file']['name'][$key]);\n    }\n} upload 1 file không có ý nghĩa và tác dụng gì cả. upload nhiều file copy 1 hoặc nhiều file   vòng foreach duyệt qua mảng error của $_files để di chuyển từng file upload thành công."
  },
  {
    "id": 53,
    "tt": 76,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Để kết nối MySQL bằng MySQLi (kiểu thủ tục), hàm nào được dùng?"
      }
    ],
    "options": {
      "A": {
        "text": "mysql_connect()",
        "multiline": false
      },
      "B": {
        "text": "mysqli_connect()",
        "multiline": false
      },
      "C": {
        "text": "connect()",
        "multiline": false
      },
      "D": {
        "text": "new mysqli()",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "MySQLi hướng thủ tục dùng mysqli_connect(); còn new mysqli() là hướng đối tượng.",
    "note": "",
    "searchText": "câu 53 tt 76 để kết nối mysql bằng mysqli (kiểu thủ tục), hàm nào được dùng? mysql_connect() mysqli_connect() connect() new mysqli()   mysqli hướng thủ tục dùng mysqli_connect(); còn new mysqli() là hướng đối tượng."
  },
  {
    "id": 54,
    "tt": 78,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Hàm nào trả về số bản ghi trong tập kết quả?"
      }
    ],
    "options": {
      "A": {
        "text": "mysqli_fetch_array()",
        "multiline": false
      },
      "B": {
        "text": "mysqli_num_rows()",
        "multiline": false
      },
      "C": {
        "text": "mysqli_query()",
        "multiline": false
      },
      "D": {
        "text": "mysqli_close()",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "mysqli_num_rows($result) trả về số lượng dòng (bản ghi) trong kết quả SELECT.",
    "note": "",
    "searchText": "câu 54 tt 78 hàm nào trả về số bản ghi trong tập kết quả? mysqli_fetch_array() mysqli_num_rows() mysqli_query() mysqli_close()   mysqli_num_rows($result) trả về số lượng dòng (bản ghi) trong kết quả select."
  },
  {
    "id": 55,
    "tt": 79,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Hàm nào được sử dụng để kết nối với cơ sở dữ liệu MySQL bằng PDO?"
      }
    ],
    "options": {
      "A": {
        "text": "connect PDO()",
        "multiline": false
      },
      "B": {
        "text": "link PDO()",
        "multiline": false
      },
      "C": {
        "text": "open PDO()",
        "multiline": false
      },
      "D": {
        "text": "new PDO()",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Kết nối MySQL qua PDO bằng cách khởi tạo đối tượng new PDO($dsn, $user, $pass).",
    "note": "",
    "searchText": "câu 55 tt 79 hàm nào được sử dụng để kết nối với cơ sở dữ liệu mysql bằng pdo? connect pdo() link pdo() open pdo() new pdo()   kết nối mysql qua pdo bằng cách khởi tạo đối tượng new pdo($dsn, $user, $pass)."
  },
  {
    "id": 56,
    "tt": 81,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Để thực thi truy vấn và nhận kết quả dạng mảng kết hợp, dùng hàm nào?"
      }
    ],
    "options": {
      "A": {
        "text": "mysqli_query()",
        "multiline": false
      },
      "B": {
        "text": "mysqli_num_rows()",
        "multiline": false
      },
      "C": {
        "text": "mysqli_fetch_assoc()",
        "multiline": false
      },
      "D": {
        "text": "mysqli_close()",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "mysqli_fetch_assoc() lấy từng dòng dữ liệu dưới dạng mảng kết hợp (tên cột => giá trị).",
    "note": "Lưu ý thực tế cần chạy mysqli_query() trước rồi mới gọi mysqli_fetch_assoc($result) để lấy mảng kết hợp.",
    "searchText": "câu 56 tt 81 để thực thi truy vấn và nhận kết quả dạng mảng kết hợp, dùng hàm nào? mysqli_query() mysqli_num_rows() mysqli_fetch_assoc() mysqli_close()  lưu ý thực tế cần chạy mysqli_query() trước rồi mới gọi mysqli_fetch_assoc($result) để lấy mảng kết hợp. mysqli_fetch_assoc() lấy từng dòng dữ liệu dưới dạng mảng kết hợp (tên cột => giá trị)."
  },
  {
    "id": 57,
    "tt": 82,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp nào để thực hiện một truy vấn SQL trong PHP?"
      }
    ],
    "options": {
      "A": {
        "text": "$conn->execute($sql);",
        "multiline": false
      },
      "B": {
        "text": "$conn->query($sql);",
        "multiline": false
      },
      "C": {
        "text": "$conn->run($sql);",
        "multiline": false
      },
      "D": {
        "text": "$conn->perform($sql);",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Ở kiểu hướng đối tượng (MySQLi OOP hoặc PDO), gọi $conn->query($sql) để chạy truy vấn.",
    "note": "",
    "searchText": "câu 57 tt 82 cú pháp nào để thực hiện một truy vấn sql trong php? $conn->execute($sql); $conn->query($sql); $conn->run($sql); $conn->perform($sql);   ở kiểu hướng đối tượng (mysqli oop hoặc pdo), gọi $conn->query($sql) để chạy truy vấn."
  },
  {
    "id": 58,
    "tt": 84,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp nào là đúng để kết nối đến cơ sở dữ liệu MySQL bằng MySQLi?"
      }
    ],
    "options": {
      "A": {
        "text": "$conn = mysqli_connect($server, $user, $password, $database);",
        "multiline": false
      },
      "B": {
        "text": "$conn = new mysqli($server, $user, $password, $database);",
        "multiline": false
      },
      "C": {
        "text": "connect($server, $user, $password, $database);",
        "multiline": false
      },
      "D": {
        "text": "A và B đều đúng",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "MySQLi hỗ trợ cả 2 kiểu: thủ tục mysqli_connect(...) và hướng đối tượng new mysqli(...).",
    "note": "",
    "searchText": "câu 58 tt 84 cú pháp nào là đúng để kết nối đến cơ sở dữ liệu mysql bằng mysqli? $conn = mysqli_connect($server, $user, $password, $database); $conn = new mysqli($server, $user, $password, $database); connect($server, $user, $password, $database); a và b đều đúng   mysqli hỗ trợ cả 2 kiểu: thủ tục mysqli_connect(...) và hướng đối tượng new mysqli(...)."
  },
  {
    "id": 59,
    "tt": 85,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Để lấy 5 bản ghi đầu tiên từ bảng Sinhvien, dùng lệnh nào trong MySQL?"
      }
    ],
    "options": {
      "A": {
        "text": "SELECT TOP 5 * FROM Sinhvien",
        "multiline": false
      },
      "B": {
        "text": "SELECT * FROM Sinhvien LIMIT 0,5",
        "multiline": false
      },
      "C": {
        "text": "SELECT * FROM Sinhvien WHERE ROWNUM <= 5",
        "multiline": false
      },
      "D": {
        "text": "SELECT * FROM Sinhvien OFFSET 0 LIMIT 5",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "MySQL dùng LIMIT offset, count để giới hạn bản ghi; LIMIT 0,5 lấy 5 dòng đầu.",
    "note": "Lưu ý D sai thứ tự cú pháp MySQL (chuẩn là LIMIT 5 OFFSET 0).",
    "searchText": "câu 59 tt 85 để lấy 5 bản ghi đầu tiên từ bảng sinhvien, dùng lệnh nào trong mysql? select top 5 * from sinhvien select * from sinhvien limit 0,5 select * from sinhvien where rownum <= 5 select * from sinhvien offset 0 limit 5  lưu ý d sai thứ tự cú pháp mysql (chuẩn là limit 5 offset 0). mysql dùng limit offset, count để giới hạn bản ghi; limit 0,5 lấy 5 dòng đầu."
  },
  {
    "id": 60,
    "tt": 86,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code sau thực hiện chức năng gì?"
      },
      {
        "type": "code",
        "value": "<?php\n   $conn = mysqli_connect(\"localhost\", \"root\", \"\", \"qlsv\");\n   if($conn){\n    echo \"Kết nối thành công\";\n}\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Tạo cơ sở dữ liệu mới và hiển thị thông báo nếu thành công",
        "multiline": false
      },
      "B": {
        "text": "Chèn dữ liệu vào cơ sở dữ liệu và hiển thị thông báo nếu thành công",
        "multiline": false
      },
      "C": {
        "text": "Xóa bảng trong cơ sở dữ liệu và hiển thị thông báo nếu thành công",
        "multiline": false
      },
      "D": {
        "text": "Kết nối cơ sở dữ liệu và hiển thị thông báo nếu thành công",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Đoạn mã gọi mysqli_connect(...) tới CSDL \"qlsv\" và kiểm tra $conn để in thông báo.",
    "note": "",
    "searchText": "câu 60 tt 86 đoạn code sau thực hiện chức năng gì?\n<?php\n   $conn = mysqli_connect(\"localhost\", \"root\", \"\", \"qlsv\");\n   if($conn){\n    echo \"kết nối thành công\";\n}\n?> tạo cơ sở dữ liệu mới và hiển thị thông báo nếu thành công chèn dữ liệu vào cơ sở dữ liệu và hiển thị thông báo nếu thành công xóa bảng trong cơ sở dữ liệu và hiển thị thông báo nếu thành công kết nối cơ sở dữ liệu và hiển thị thông báo nếu thành công   đoạn mã gọi mysqli_connect(...) tới csdl \"qlsv\" và kiểm tra $conn để in thông báo."
  },
  {
    "id": 61,
    "tt": 87,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả đoạn code sau là gì?"
      },
      {
        "type": "code",
        "value": "<?php\n$sql = \"SELECT COUNT(*) AS     SoLuong FROM sinhvien\";\n$result = mysqli_query($conn, $sql);\n $row = mysqli_fetch_assoc($result);\necho $row['SoLuong'];\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Hiển thị tổng số dòng trong bảng sinhvien",
        "multiline": false
      },
      "B": {
        "text": "Hiển thị toàn bộ dữ liệu bảng sinhvien",
        "multiline": false
      },
      "C": {
        "text": "Hiển thị tên cột SoLuong",
        "multiline": false
      },
      "D": {
        "text": "Lỗi cú pháp",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "SELECT COUNT(*) AS SoLuong đếm tổng số dòng rồi in giá trị qua $row[\"SoLuong\"].",
    "note": "",
    "searchText": "câu 61 tt 87 kết quả đoạn code sau là gì?\n<?php\n    $sql = \"select count(*) as     soluong from sinhvien\";\n    $result = mysqli_query($conn, $sql);\n     $row = mysqli_fetch_assoc($result);\n    echo $row['soluong'];\n?> hiển thị tổng số dòng trong bảng sinhvien hiển thị toàn bộ dữ liệu bảng sinhvien hiển thị tên cột soluong lỗi cú pháp   select count(*) as soluong đếm tổng số dòng rồi in giá trị qua $row[\"soluong\"]."
  },
  {
    "id": 62,
    "tt": 88,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Code PHP sau gặp lỗi ở đâu?"
      },
      {
        "type": "code",
        "value": "<?php\nif($conn == mysqli_connect(\"localhost\", \"root\", \"\", \"qlsv\"))\n   echo \"ok\";\nelse\n   echo \"fail\";\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Sai hàm kết nối",
        "multiline": false
      },
      "B": {
        "text": "Thiếu dấu {}",
        "multiline": false
      },
      "C": {
        "text": "Thiếu dấu ; sau if",
        "multiline": false
      },
      "D": {
        "text": "Không bị lỗi",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Trong phạm vi đề gốc không có lỗi cú pháp (dù thực tế nên dùng phép gán = thay vì ==).",
    "note": "Lưu ý code dùng phép so sánh == thay vì gán = (có thể đề gốc gõ nhầm); nếu $conn chưa khai báo sẽ phát cảnh báo Undefined variable.",
    "searchText": "câu 62 tt 88 code php sau gặp lỗi ở đâu?\n<?php\n  if($conn == mysqli_connect(\"localhost\", \"root\", \"\", \"qlsv\"))\n     echo \"ok\";\n  else\n     echo \"fail\";\n?> sai hàm kết nối thiếu dấu {} thiếu dấu ; sau if không bị lỗi  lưu ý code dùng phép so sánh == thay vì gán = (có thể đề gốc gõ nhầm); nếu $conn chưa khai báo sẽ phát cảnh báo undefined variable. trong phạm vi đề gốc không có lỗi cú pháp (dù thực tế nên dùng phép gán = thay vì ==)."
  },
  {
    "id": 63,
    "tt": 89,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn lệnh PHP nào thực thi truy vấn tạo CSDL qlsv?"
      }
    ],
    "options": {
      "A": {
        "text": "CREATE DATABASE qlsv;",
        "multiline": false
      },
      "B": {
        "text": "mysqli_create_database($conn, \"qlsv\");",
        "multiline": false
      },
      "C": {
        "text": "$sql = \"CREATE DATABASE qlsv\";\nmysqli_query($conn, $sql);",
        "multiline": true
      },
      "D": {
        "text": "$sql = \"INSERT DATABASE qlsv\";",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Cần gán chuỗi SQL \"CREATE DATABASE qlsv\" rồi thực thi bằng mysqli_query($conn, $sql).",
    "note": "",
    "searchText": "câu 63 tt 89 đoạn lệnh php nào thực thi truy vấn tạo csdl qlsv? create database qlsv; mysqli_create_database($conn, \"qlsv\"); $sql = \"create database qlsv\";\nmysqli_query($conn, $sql); $sql = \"insert database qlsv\";   cần gán chuỗi sql \"create database qlsv\" rồi thực thi bằng mysqli_query($conn, $sql)."
  },
  {
    "id": 64,
    "tt": 90,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Câu lệnh PHP dùng để cập nhật Tongdiem của sinhvien có Masv='001' thành 3.5?"
      }
    ],
    "options": {
      "A": {
        "text": "CHANGE sinhvien SET Tongdiem=3.5;",
        "multiline": false
      },
      "B": {
        "text": "UPDATE sinhvien SET Tongdiem=3.5 WHERE Masv='001';",
        "multiline": false
      },
      "C": {
        "text": "MODIFY sinhvien SET Tongdiem=3.5;",
        "multiline": false
      },
      "D": {
        "text": "INSERT INTO sinhvien Tongdiem=3.5;",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Lệnh SQL sửa dữ liệu đúng là UPDATE bảng SET cột=giá_trị WHERE điều_kiện.",
    "note": "",
    "searchText": "câu 64 tt 90 câu lệnh php dùng để cập nhật tongdiem của sinhvien có masv='001' thành 3.5? change sinhvien set tongdiem=3.5; update sinhvien set tongdiem=3.5 where masv='001'; modify sinhvien set tongdiem=3.5; insert into sinhvien tongdiem=3.5;   lệnh sql sửa dữ liệu đúng là update bảng set cột=giá_trị where điều_kiện."
  },
  {
    "id": 65,
    "tt": 91,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Hàm lấy ngày hiện tại của hệ thống:"
      }
    ],
    "options": {
      "A": {
        "text": "GETDATE();",
        "multiline": false
      },
      "B": {
        "text": "NOW();",
        "multiline": false
      },
      "C": {
        "text": "CURDATE();",
        "multiline": false
      },
      "D": {
        "text": "TODAY();",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "CURDATE() trả về ngày hiện tại (YYYY-MM-DD) trong MySQL; NOW() trả cả ngày và giờ.",
    "note": "Lưu ý CURDATE() là hàm ngày của MySQL (trả về ngày hiện tại, khác NOW() trả cả ngày và giờ).",
    "searchText": "câu 65 tt 91 hàm lấy ngày hiện tại của hệ thống: getdate(); now(); curdate(); today();  lưu ý curdate() là hàm ngày của mysql (trả về ngày hiện tại, khác now() trả cả ngày và giờ). curdate() trả về ngày hiện tại (yyyy-mm-dd) trong mysql; now() trả cả ngày và giờ."
  },
  {
    "id": 66,
    "tt": 92,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Biến session trong PHP được sử dụng để làm gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Lưu trữ file cho cùng một người dùng",
        "multiline": false
      },
      "B": {
        "text": "Lưu trữ dữ liệu giữa các request cho cùng một người dùng",
        "multiline": false
      },
      "C": {
        "text": "Lưu trữ hình ảnh cho cùng một người dùng",
        "multiline": false
      },
      "D": {
        "text": "Lưu trữ mã nguồn",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Session lưu dữ liệu ở phía server để duy trì trạng thái xuyên suốt các request của người dùng.",
    "note": "",
    "searchText": "câu 66 tt 92 biến session trong php được sử dụng để làm gì? lưu trữ file cho cùng một người dùng lưu trữ dữ liệu giữa các request cho cùng một người dùng lưu trữ hình ảnh cho cùng một người dùng lưu trữ mã nguồn   session lưu dữ liệu ở phía server để duy trì trạng thái xuyên suốt các request của người dùng."
  },
  {
    "id": 67,
    "tt": 93,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Hàm khởi tạo session là?"
      }
    ],
    "options": {
      "A": {
        "text": "start_session()",
        "multiline": false
      },
      "B": {
        "text": "session_start()",
        "multiline": false
      },
      "C": {
        "text": "begin_session()",
        "multiline": false
      },
      "D": {
        "text": "create_session()",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "session_start() khởi tạo hoặc tiếp tục phiên session; phải gọi trước khi xuất nội dung HTML.",
    "note": "",
    "searchText": "câu 67 tt 93 hàm khởi tạo session là? start_session() session_start() begin_session() create_session()   session_start() khởi tạo hoặc tiếp tục phiên session; phải gọi trước khi xuất nội dung html."
  },
  {
    "id": 68,
    "tt": 94,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Hàm thiết lập cookie là?"
      }
    ],
    "options": {
      "A": {
        "text": "setcookie()",
        "multiline": false
      },
      "B": {
        "text": "create_cookie()",
        "multiline": false
      },
      "C": {
        "text": "cookie_create()",
        "multiline": false
      },
      "D": {
        "text": "cookie_set()",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "setcookie() dùng để tạo hoặc cập nhật cookie gửi về trình duyệt người dùng.",
    "note": "",
    "searchText": "câu 68 tt 94 hàm thiết lập cookie là? setcookie() create_cookie() cookie_create() cookie_set()   setcookie() dùng để tạo hoặc cập nhật cookie gửi về trình duyệt người dùng."
  },
  {
    "id": 69,
    "tt": 95,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp nào để lấy giá trị từ session?"
      }
    ],
    "options": {
      "A": {
        "text": "$value = get_session('key');",
        "multiline": false
      },
      "B": {
        "text": "$value = $_SESSION['key'];",
        "multiline": false
      },
      "C": {
        "text": "$value = session_value('key');",
        "multiline": false
      },
      "D": {
        "text": "$value = fetch_session('key');",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Truy cập biến session thông qua mảng siêu toàn cục $_SESSION[\"tên_khóa\"].",
    "note": "",
    "searchText": "câu 69 tt 95 cú pháp nào để lấy giá trị từ session? $value = get_session('key'); $value = $_session['key']; $value = session_value('key'); $value = fetch_session('key');   truy cập biến session thông qua mảng siêu toàn cục $_session[\"tên_khóa\"]."
  },
  {
    "id": 70,
    "tt": 96,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Page layout truyền tham số bằng:"
      }
    ],
    "options": {
      "A": {
        "text": "$_POST",
        "multiline": false
      },
      "B": {
        "text": "$_GET",
        "multiline": false
      },
      "C": {
        "text": "$_COOKIE",
        "multiline": false
      },
      "D": {
        "text": "$_SESSION",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Liên kết page layout thường truyền tham số trang trên URL (vd: ?page_layout=...) nên dùng $_GET.",
    "note": "",
    "searchText": "câu 70 tt 96 page layout truyền tham số bằng: $_post $_get $_cookie $_session   liên kết page layout thường truyền tham số trang trên url (vd: ?page_layout=...) nên dùng $_get."
  },
  {
    "id": 71,
    "tt": 97,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code này thực hiện:"
      },
      {
        "type": "code",
        "value": "<?php\nsession_start();\nif(isset($_SESSION['user']))\nunset($_SESSION['user']);\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Tạo session user",
        "multiline": false
      },
      "B": {
        "text": "Xóa tất cả session",
        "multiline": false
      },
      "C": {
        "text": "Kiểm tra session user có tồn tại không?",
        "multiline": false
      },
      "D": {
        "text": "Xóa session user",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "unset($_SESSION[\"user\"]) chỉ xóa riêng biến session \"user\" nếu biến đó tồn tại.",
    "note": "",
    "searchText": "câu 71 tt 97 đoạn code này thực hiện:\n<?php\n    session_start();\n    if(isset($_session['user']))      \n    unset($_session['user']);\n?> tạo session user xóa tất cả session kiểm tra session user có tồn tại không? xóa session user   unset($_session[\"user\"]) chỉ xóa riêng biến session \"user\" nếu biến đó tồn tại."
  },
  {
    "id": 72,
    "tt": 98,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả đoạn code:"
      },
      {
        "type": "code",
        "value": "<?php\nsession_start();\n$_SESSION['user'] = \"admin\";\nunset($_SESSION['user']);\necho $_SESSION['user'];\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "admin",
        "multiline": false
      },
      "B": {
        "text": "Hiển thị chuỗi rỗng",
        "multiline": false
      },
      "C": {
        "text": "Báo lỗi, không thực hiện được",
        "multiline": false
      },
      "D": {
        "text": "Không xác định được",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Biến session \"user\" đã bị unset() nên khi echo sẽ không còn giá trị (rỗng).",
    "note": "Lưu ý sau khi unset(), PHP 7/8 phát Notice/Warning 'Undefined array key' và không in giá trị; trong 4 lựa chọn, B là đáp án theo file gốc.",
    "searchText": "câu 72 tt 98 kết quả đoạn code:\n<?php\n   session_start();\n   $_session['user'] = \"admin\";\n   unset($_session['user']);\n   echo $_session['user'];\n?> admin hiển thị chuỗi rỗng báo lỗi, không thực hiện được không xác định được  lưu ý sau khi unset(), php 7/8 phát notice/warning 'undefined array key' và không in giá trị; trong 4 lựa chọn, b là đáp án theo file gốc. biến session \"user\" đã bị unset() nên khi echo sẽ không còn giá trị (rỗng)."
  },
  {
    "id": 73,
    "tt": 99,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp nào để thiết lập thời gian sống cho cookie?"
      }
    ],
    "options": {
      "A": {
        "text": "cookie($name, $value, time() + 3600);",
        "multiline": false
      },
      "B": {
        "text": "define_cookie($name, $value, time() + 3600);",
        "multiline": false
      },
      "C": {
        "text": "setcookie($name, $value, time() + 3600);",
        "multiline": false
      },
      "D": {
        "text": "create_cookie($name, $value, time() + 3600);",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Tham số thứ 3 của setcookie() là thời điểm hết hạn (timestamp): time() + 3600 = sống 1 giờ.",
    "note": "",
    "searchText": "câu 73 tt 99 cú pháp nào để thiết lập thời gian sống cho cookie? cookie($name, $value, time() + 3600); define_cookie($name, $value, time() + 3600); setcookie($name, $value, time() + 3600); create_cookie($name, $value, time() + 3600);   tham số thứ 3 của setcookie() là thời điểm hết hạn (timestamp): time() + 3600 = sống 1 giờ."
  },
  {
    "id": 74,
    "tt": 100,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Page layout thực hiện include file bằng:"
      }
    ],
    "options": {
      "A": {
        "text": "include $_GET['page_layout'].\".php\";",
        "multiline": false
      },
      "B": {
        "text": "include \"trangchu.php\";",
        "multiline": false
      },
      "C": {
        "text": "switch($_GET['page_layout']){case...}",
        "multiline": false
      },
      "D": {
        "text": "load(\"file.php\");",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Ghép giá trị $_GET[\"page_layout\"] với đuôi \".php\" rồi nạp file động bằng lệnh include.",
    "note": "",
    "searchText": "câu 74 tt 100 page layout thực hiện include file bằng: include $_get['page_layout'].\".php\"; include \"trangchu.php\"; switch($_get['page_layout']){case...} load(\"file.php\");   ghép giá trị $_get[\"page_layout\"] với đuôi \".php\" rồi nạp file động bằng lệnh include."
  },
  {
    "id": 75,
    "tt": 101,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Tập tin PHP được lưu trữ ở đâu để chạy được?"
      }
    ],
    "options": {
      "A": {
        "text": "Ổ đĩa C:\\",
        "multiline": false
      },
      "B": {
        "text": "Thư mục webserver",
        "multiline": false
      },
      "C": {
        "text": "Desktop",
        "multiline": false
      },
      "D": {
        "text": "Thư mục bất kỳ",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "File PHP cần đặt trong thư mục gốc của webserver (như htdocs/www) để bộ thông dịch PHP xử lý.",
    "note": "",
    "searchText": "câu 75 tt 101 tập tin php được lưu trữ ở đâu để chạy được? ổ đĩa c:\\ thư mục webserver desktop thư mục bất kỳ   file php cần đặt trong thư mục gốc của webserver (như htdocs/www) để bộ thông dịch php xử lý."
  },
  {
    "id": 76,
    "tt": 102,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Khi một file có phần mở rộng .html và chứa mã PHP, điều gì xảy ra nếu server không cấu hình xử lý thẻ short/open?"
      }
    ],
    "options": {
      "A": {
        "text": "Mã PHP vẫn được thực thi",
        "multiline": false
      },
      "B": {
        "text": "Mã PHP sẽ hiển thị ở dạng plain text trong trình duyệt",
        "multiline": false
      },
      "C": {
        "text": "Mã PHP không được thực thi, trình duyệt nhận HTML tĩnh",
        "multiline": false
      },
      "D": {
        "text": "Server tự động đổi thành .php và thực thi",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Server mặc định không chạy PHP bên trong file .html nên trình duyệt chỉ nhận phần HTML tĩnh.",
    "note": "",
    "searchText": "câu 76 tt 102 khi một file có phần mở rộng .html và chứa mã php, điều gì xảy ra nếu server không cấu hình xử lý thẻ short/open? mã php vẫn được thực thi mã php sẽ hiển thị ở dạng plain text trong trình duyệt mã php không được thực thi, trình duyệt nhận html tĩnh server tự động đổi thành .php và thực thi   server mặc định không chạy php bên trong file .html nên trình duyệt chỉ nhận phần html tĩnh."
  },
  {
    "id": 77,
    "tt": 103,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Kết quả của biểu thức (\"100\" + 20) trong PHP là:"
      }
    ],
    "options": {
      "A": {
        "text": "\"10020\"",
        "multiline": false
      },
      "B": {
        "text": "120",
        "multiline": false
      },
      "C": {
        "text": "\"120\"",
        "multiline": false
      },
      "D": {
        "text": "Lỗi",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Toán tử + luôn thực hiện phép cộng số học: PHP tự ép chuỗi số \"100\" thành 100 rồi cộng 20 = 120.",
    "note": "",
    "searchText": "câu 77 tt 103 kết quả của biểu thức (\"100\" + 20) trong php là: \"10020\" 120 \"120\" lỗi   toán tử + luôn thực hiện phép cộng số học: php tự ép chuỗi số \"100\" thành 100 rồi cộng 20 = 120."
  },
  {
    "id": 78,
    "tt": 104,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Hàm var_dump() thực hiện công việc gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Trả về kiểu dữ liệu",
        "multiline": false
      },
      "B": {
        "text": "Kiểm tra biến tồn tại",
        "multiline": false
      },
      "C": {
        "text": "Xóa biến",
        "multiline": false
      },
      "D": {
        "text": "Hiển thị kiểu và giá trị chi tiết của biến",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "var_dump() in đầy đủ kiểu dữ liệu, độ dài (với chuỗi/mảng) và giá trị chi tiết của biến.",
    "note": "",
    "searchText": "câu 78 tt 104 hàm var_dump() thực hiện công việc gì? trả về kiểu dữ liệu kiểm tra biến tồn tại xóa biến hiển thị kiểu và giá trị chi tiết của biến   var_dump() in đầy đủ kiểu dữ liệu, độ dài (với chuỗi/mảng) và giá trị chi tiết của biến."
  },
  {
    "id": 79,
    "tt": 105,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Để truy cập biến toàn cục $a bên trong hàm, cách nào đúng?"
      }
    ],
    "options": {
      "A": {
        "text": "global $a;",
        "multiline": false
      },
      "B": {
        "text": "use $a;",
        "multiline": false
      },
      "C": {
        "text": "$GLOBALS['a']",
        "multiline": false
      },
      "D": {
        "text": "return $a;",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Dùng từ khóa global $a; bên trong hàm để liên kết trực tiếp tới biến toàn cục $a.",
    "note": "Lưu ý kỹ thuật: cả A (global $a;) và C ($GLOBALS['a']) đều truy cập được biến toàn cục trong hàm; file gốc chấm A.",
    "searchText": "câu 79 tt 105 để truy cập biến toàn cục $a bên trong hàm, cách nào đúng? global $a; use $a; $globals['a'] return $a;  lưu ý kỹ thuật: cả a (global $a;) và c ($globals['a']) đều truy cập được biến toàn cục trong hàm; file gốc chấm a. dùng từ khóa global $a; bên trong hàm để liên kết trực tiếp tới biến toàn cục $a."
  },
  {
    "id": 80,
    "tt": 106,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Cú pháp định nghĩa hằng sử dụng từ khóa const như thế nào?"
      }
    ],
    "options": {
      "A": {
        "text": "define(NAME, value);",
        "multiline": false
      },
      "B": {
        "text": "constant(NAME, value);",
        "multiline": false
      },
      "C": {
        "text": "const NAME = value;",
        "multiline": false
      },
      "D": {
        "text": "const('NAME', value);",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Cú pháp khai báo hằng bằng từ khóa const là const TÊN_HẰNG = giá_trị; (không có dấu $).",
    "note": "",
    "searchText": "câu 80 tt 106 cú pháp định nghĩa hằng sử dụng từ khóa const như thế nào? define(name, value); constant(name, value); const name = value; const('name', value);   cú pháp khai báo hằng bằng từ khóa const là const tên_hằng = giá_trị; (không có dấu $)."
  },
  {
    "id": 81,
    "tt": 107,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Toán tử 3 ngôi (ternary) có cú pháp:"
      }
    ],
    "options": {
      "A": {
        "text": "if (cond) then a else b",
        "multiline": false
      },
      "B": {
        "text": "cond ? a : b",
        "multiline": false
      },
      "C": {
        "text": "cond ? (a,b)",
        "multiline": false
      },
      "D": {
        "text": "cond : a ? b",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Toán tử 3 ngôi viết tắt if...else theo dạng: điều_kiện ? giá_trị_đúng : giá_trị_sai.",
    "note": "",
    "searchText": "câu 81 tt 107 toán tử 3 ngôi (ternary) có cú pháp: if (cond) then a else b cond ? a : b cond ? (a,b) cond : a ? b   toán tử 3 ngôi viết tắt if...else theo dạng: điều_kiện ? giá_trị_đúng : giá_trị_sai."
  },
  {
    "id": 82,
    "tt": 109,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n      $a = \"5\";\n      $b = 3;\n      $a += $b;\necho gettype($a) . \":\" . $a;\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "string:8",
        "multiline": false
      },
      "B": {
        "text": "double:8",
        "multiline": false
      },
      "C": {
        "text": "integer:8",
        "multiline": false
      },
      "D": {
        "text": "string:53",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Phép += ép chuỗi \"5\" sang số nguyên 5 rồi cộng 3 thành int 8 -> in \"integer:8\".",
    "note": "",
    "searchText": "câu 82 tt 109 đoạn mã:\n<?php\n         $a = \"5\";\n         $b = 3;\n         $a += $b;\n   echo gettype($a) . \":\" . $a;\n?> string:8 double:8 integer:8 string:53   phép += ép chuỗi \"5\" sang số nguyên 5 rồi cộng 3 thành int 8 -> in \"integer:8\"."
  },
  {
    "id": 83,
    "tt": 110,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n$x = 3;\n echo ++$x;\n echo $x++;\n?>"
      },
      {
        "type": "text",
        "value": "Chuỗi in ra là:"
      }
    ],
    "options": {
      "A": {
        "text": "34 (không khoảng trắng)",
        "multiline": false
      },
      "B": {
        "text": "44 (không khoảng trắng)",
        "multiline": false
      },
      "C": {
        "text": "4 4 (có khoảng trắng)",
        "multiline": false
      },
      "D": {
        "text": "3 4 (có khoảng trắng)",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "++$x tăng lên 4 rồi in 4; $x++ in 4 trước rồi mới tăng lên 5 -> \"44\".",
    "note": "",
    "searchText": "câu 83 tt 110 đoạn mã:\n<?php\n       $x = 3;\n        echo ++$x;\n        echo $x++;\n?>\nchuỗi in ra là: 34 (không khoảng trắng) 44 (không khoảng trắng) 4 4 (có khoảng trắng) 3 4 (có khoảng trắng)   ++$x tăng lên 4 rồi in 4; $x++ in 4 trước rồi mới tăng lên 5 -> \"44\"."
  },
  {
    "id": 84,
    "tt": 111,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n$a = null;\n$b = (int)$a;\n$c = (bool)$a;\necho $b . \",\" . ($c ? \"true\":\"false\");\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả là:"
      }
    ],
    "options": {
      "A": {
        "text": "0,true",
        "multiline": false
      },
      "B": {
        "text": ",false",
        "multiline": false
      },
      "C": {
        "text": "0,false",
        "multiline": false
      },
      "D": {
        "text": "NULL,false",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Ép null sang (int) ra 0, sang (bool) ra false -> echo ra \"0,false\".",
    "note": "",
    "searchText": "câu 84 tt 111 đoạn mã:\n<?php\n    $a = null;\n    $b = (int)$a;\n    $c = (bool)$a;\n    echo $b . \",\" . ($c ? \"true\":\"false\");\n?>\nkết quả là: 0,true ,false 0,false null,false   ép null sang (int) ra 0, sang (bool) ra false -> echo ra \"0,false\"."
  },
  {
    "id": 85,
    "tt": 112,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\ndefine('PI', 3.14);\n$PI = 10;\necho PI . \"-\" . $PI;\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả sẽ là:"
      }
    ],
    "options": {
      "A": {
        "text": "3.14-10",
        "multiline": false
      },
      "B": {
        "text": "10-3.14",
        "multiline": false
      },
      "C": {
        "text": "3.14-3.14",
        "multiline": false
      },
      "D": {
        "text": "Lỗi trùng tên",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Hằng số PI (không có $) và biến $PI hoàn toàn độc lập với nhau -> \"3.14-10\".",
    "note": "",
    "searchText": "câu 85 tt 112 đoạn mã:\n<?php\n     define('pi', 3.14);\n     $pi = 10;\n     echo pi . \"-\" . $pi;\n?>\nkết quả sẽ là: 3.14-10 10-3.14 3.14-3.14 lỗi trùng tên   hằng số pi (không có $) và biến $pi hoàn toàn độc lập với nhau -> \"3.14-10\"."
  },
  {
    "id": 86,
    "tt": 113,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n$arr = array();\n echo is_array($arr) ? \"yes\" : \"no\";\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả sẽ là:"
      }
    ],
    "options": {
      "A": {
        "text": "No",
        "multiline": false
      },
      "B": {
        "text": "yes",
        "multiline": false
      },
      "C": {
        "text": "null",
        "multiline": false
      },
      "D": {
        "text": "Lỗi",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "array() là một mảng rỗng nhưng vẫn có kiểu mảng nên is_array($arr) trả về true -> \"yes\".",
    "note": "",
    "searchText": "câu 86 tt 113 đoạn mã:\n<?php\n   $arr = array();\n    echo is_array($arr) ? \"yes\" : \"no\";\n?>\nkết quả sẽ là: no yes null lỗi   array() là một mảng rỗng nhưng vẫn có kiểu mảng nên is_array($arr) trả về true -> \"yes\"."
  },
  {
    "id": 87,
    "tt": 114,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n$txt = \"Tài\";\necho \"<p>Tài <b style='color:green'>liệu</b> học    CSS</p>\";\n?>"
      },
      {
        "type": "text",
        "value": "Câu hỏi: vì sao đoạn echo trên hợp lệ (không gây lỗi cú pháp)?"
      }
    ],
    "options": {
      "A": {
        "text": "Vì chuỗi dùng ngoặc kép nên không chứa nháy đơn",
        "multiline": false
      },
      "B": {
        "text": "Vì chuỗi dùng ngoặc đơn nên có thể chứa nháy kép trong HTML",
        "multiline": false
      },
      "C": {
        "text": "Vì PHP tự động escape chuỗi",
        "multiline": false
      },
      "D": {
        "text": "Vì trong ví dụ echo dùng chuỗi ngoặc kép ngoài nhưng HTML dùng nháy đơn (tương thích)",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": true,
    "explanation": "Chuỗi ngoài dùng nháy kép, thuộc tính HTML bên trong dùng nháy đơn nên không xung đột.",
    "note": "",
    "searchText": "câu 87 tt 114 đoạn mã:\n<?php\n   $txt = \"tài\";\n   echo \"<p>tài <b style='color:green'>liệu</b> học    css</p>\";\n?>\ncâu hỏi: vì sao đoạn echo trên hợp lệ (không gây lỗi cú pháp)? vì chuỗi dùng ngoặc kép nên không chứa nháy đơn vì chuỗi dùng ngoặc đơn nên có thể chứa nháy kép trong html vì php tự động escape chuỗi vì trong ví dụ echo dùng chuỗi ngoặc kép ngoài nhưng html dùng nháy đơn (tương thích) chuỗi ngoài dùng nháy kép, thuộc tính html bên trong dùng nháy đơn nên không xung đột. "
  },
  {
    "id": 88,
    "tt": 115,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n$x = \"100Hello\";\nvar_dump($x + 0);\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả var_dump sẽ cho:"
      }
    ],
    "options": {
      "A": {
        "text": "int(100)",
        "multiline": false
      },
      "B": {
        "text": "string(\"100Hello\")",
        "multiline": false
      },
      "C": {
        "text": "float(100.0)",
        "multiline": false
      },
      "D": {
        "text": "Null",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": true,
    "explanation": "Ép kiểu số từ phần đầu \"100\" cộng 0 -> int(100) (có thể kèm Notice/Warning tùy phiên bản PHP).",
    "note": "",
    "searchText": "câu 88 tt 115 đoạn mã:\n<?php\n      $x = \"100hello\";\n      var_dump($x + 0);\n?>\nkết quả var_dump sẽ cho: int(100) string(\"100hello\") float(100.0) null ép kiểu số từ phần đầu \"100\" cộng 0 -> int(100) (có thể kèm notice/warning tùy phiên bản php). "
  },
  {
    "id": 89,
    "tt": 116,
    "chapter": "co-ban",
    "segments": [
      {
        "type": "code",
        "value": "<?php\nfunction f() {\n    static $n = 0;\n    echo $n;\n    $n++;\n}\nf(); f(); f();\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả in ra là:"
      }
    ],
    "options": {
      "A": {
        "text": "000",
        "multiline": false
      },
      "B": {
        "text": "012",
        "multiline": false
      },
      "C": {
        "text": "1111",
        "multiline": false
      },
      "D": {
        "text": "012012",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "Biến static $n giữ lại giá trị giữa các lần gọi hàm -> in 0, 1, 2 -> 012.",
    "note": "",
    "searchText": "câu 89 tt 116 <?php\n       function f() {\n                             static $n = 0;\n                              echo $n;\n                               $n++;\n                             }\n       f(); f(); f();\n?>\nkết quả in ra là: 000 012 1111 012012 biến static $n giữ lại giá trị giữa các lần gọi hàm -> in 0, 1, 2 -> 012. "
  },
  {
    "id": 90,
    "tt": 119,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Với mảng kết hợp (associative array), muốn in cả khóa và giá trị, dùng:"
      }
    ],
    "options": {
      "A": {
        "text": "foreach ($arr as $val)",
        "multiline": false
      },
      "B": {
        "text": "foreach ($arr as $k => $v)",
        "multiline": false
      },
      "C": {
        "text": "for ($i=0; $i<count($arr); $i++)",
        "multiline": false
      },
      "D": {
        "text": "while ($arr)",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "foreach ($arr as $k => $v) duyệt cả khóa và giá trị của mảng kết hợp.",
    "note": "",
    "searchText": "câu 90 tt 119 với mảng kết hợp (associative array), muốn in cả khóa và giá trị, dùng: foreach ($arr as $val) foreach ($arr as $k => $v) for ($i=0; $i<count($arr); $i++) while ($arr) foreach ($arr as $k => $v) duyệt cả khóa và giá trị của mảng kết hợp. "
  },
  {
    "id": 91,
    "tt": 121,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã nào sau đây in ra các phần tử mảng $arr = ['a','b','c'] theo thứ tự?"
      }
    ],
    "options": {
      "A": {
        "text": "foreach ($arr as $v) echo $v;",
        "multiline": false
      },
      "B": {
        "text": "foreach ($arr as $k=>$v) echo $k;",
        "multiline": false
      },
      "C": {
        "text": "for($i=1;$i<=count($arr);$i++) echo $arr[$i];",
        "multiline": false
      },
      "D": {
        "text": "echo implode(\",\", $arr);",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": true,
    "explanation": "foreach ($arr as $v) echo $v; in đúng thứ tự abc (C lệch chỉ số từ 1, D có thêm dấu phẩy).",
    "note": "",
    "searchText": "câu 91 tt 121 đoạn mã nào sau đây in ra các phần tử mảng $arr = ['a','b','c'] theo thứ tự? foreach ($arr as $v) echo $v; foreach ($arr as $k=>$v) echo $k; for($i=1;$i<=count($arr);$i++) echo $arr[$i]; echo implode(\",\", $arr); foreach ($arr as $v) echo $v; in đúng thứ tự abc (c lệch chỉ số từ 1, d có thêm dấu phẩy). "
  },
  {
    "id": 92,
    "tt": 122,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n$arr = [1,2,3];\nfor($i=0;$i<count($arr);$i++){\n        echo $arr[$i];\n       array_pop($arr);\n }\n?>"
      },
      {
        "type": "text",
        "value": "Số lần echo thực thi là:"
      }
    ],
    "options": {
      "A": {
        "text": "Vô hạn",
        "multiline": false
      },
      "B": {
        "text": "1",
        "multiline": false
      },
      "C": {
        "text": "3",
        "multiline": false
      },
      "D": {
        "text": "2",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": true,
    "explanation": "Vòng 1: $i=0 < 3 in 1, pop còn 2 phần tử; vòng 2: $i=1 < 2 in 2, pop còn 1; vòng 3: $i=2 < 1 dừng -> 2 lần.",
    "note": "",
    "searchText": "câu 92 tt 122 đoạn mã:\n<?php\n       $arr = [1,2,3];\n       for($i=0;$i<count($arr);$i++){\n               echo $arr[$i];\n              array_pop($arr);\n        }\n?>\nsố lần echo thực thi là: vô hạn 1 3 2 vòng 1: $i=0 < 3 in 1, pop còn 2 phần tử; vòng 2: $i=1 < 2 in 2, pop còn 1; vòng 3: $i=2 < 1 dừng -> 2 lần. "
  },
  {
    "id": 93,
    "tt": 123,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Cho:"
      },
      {
        "type": "code",
        "value": "<?php\n$a = 0;\nwhile ($a++ < 3) echo $a;\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả in ra sẽ là?"
      }
    ],
    "options": {
      "A": {
        "text": "012",
        "multiline": false
      },
      "B": {
        "text": "123",
        "multiline": false
      },
      "C": {
        "text": "1234",
        "multiline": false
      },
      "D": {
        "text": "111",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": true,
    "explanation": "Điều kiện so sánh trước rồi tăng $a: 0<3 (in 1), 1<3 (in 2), 2<3 (in 3), 3<3 dừng -> 123.",
    "note": "",
    "searchText": "câu 93 tt 123 cho:\n<?php\n     $a = 0;\n     while ($a++ < 3) echo $a;\n?>\nkết quả in ra sẽ là? 012 123 1234 111 điều kiện so sánh trước rồi tăng $a: 0<3 (in 1), 1<3 (in 2), 2<3 (in 3), 3<3 dừng -> 123. "
  },
  {
    "id": 94,
    "tt": 124,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\nfor($i=1;$i<=3;$i++) {\n        if($i==2) { $i++; }\n        echo $i;\n}\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả in:"
      }
    ],
    "options": {
      "A": {
        "text": "123",
        "multiline": false
      },
      "B": {
        "text": "134",
        "multiline": false
      },
      "C": {
        "text": "13",
        "multiline": false
      },
      "D": {
        "text": "124",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "$i=1 in 1; $i=2 tăng thêm 1 thành 3 rồi in 3; vòng sau $i=4 vượt 3 nên dừng -> \"13\".",
    "note": "",
    "searchText": "câu 94 tt 124 đoạn mã:\n<?php\n    for($i=1;$i<=3;$i++) {\n            if($i==2) { $i++; }\n            echo $i;\n    }\n?>\nkết quả in: 123 134 13 124   $i=1 in 1; $i=2 tăng thêm 1 thành 3 rồi in 3; vòng sau $i=4 vượt 3 nên dừng -> \"13\"."
  },
  {
    "id": 95,
    "tt": 125,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Cho:"
      },
      {
        "type": "code",
        "value": "<?php\nfor($i=0;$i<3;$i++)\n     echo $i;\necho $i;\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả in cuối cùng (kể cả echo bên ngoài vòng):"
      }
    ],
    "options": {
      "A": {
        "text": "0123",
        "multiline": false
      },
      "B": {
        "text": "0122",
        "multiline": false
      },
      "C": {
        "text": "012",
        "multiline": false
      },
      "D": {
        "text": "3",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Vòng lặp in 0, 1, 2 và thoát khi $i=3; lệnh echo bên ngoài in tiếp 3 -> \"0123\".",
    "note": "",
    "searchText": "câu 95 tt 125 cho:\n<?php\n           for($i=0;$i<3;$i++)\n                echo $i;\n           echo $i;\n?>\nkết quả in cuối cùng (kể cả echo bên ngoài vòng): 0123 0122 012 3   vòng lặp in 0, 1, 2 và thoát khi $i=3; lệnh echo bên ngoài in tiếp 3 -> \"0123\"."
  },
  {
    "id": 96,
    "tt": 126,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Cho:"
      },
      {
        "type": "code",
        "value": "<?php\n$arr = [\"x\",\"y\",\"z\"];\n foreach($arr as $v) {\n       echo $v;\n       $arr[] = \"w\";\n       if (count($arr) > 10) break;\n  }\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả in ra của đoạn mã PHP sau là bao nhiêu ký tự?"
      }
    ],
    "options": {
      "A": {
        "text": "Vô hạn",
        "multiline": false
      },
      "B": {
        "text": "3",
        "multiline": false
      },
      "C": {
        "text": "11",
        "multiline": false
      },
      "D": {
        "text": "4",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "PHP duyệt foreach trên bản sao (copy-on-write) của mảng gốc nên chỉ in 3 phần tử x, y, z.",
    "note": "",
    "searchText": "câu 96 tt 126 cho:\n<?php\n      $arr = [\"x\",\"y\",\"z\"];\n       foreach($arr as $v) {\n             echo $v;\n             $arr[] = \"w\";\n             if (count($arr) > 10) break;\n        }\n?>\nkết quả in ra của đoạn mã php sau là bao nhiêu ký tự? vô hạn 3 11 4   php duyệt foreach trên bản sao (copy-on-write) của mảng gốc nên chỉ in 3 phần tử x, y, z."
  },
  {
    "id": 97,
    "tt": 127,
    "chapter": "vong-lap",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn mã:"
      },
      {
        "type": "code",
        "value": "<?php\n$a = 2;\nswitch ($a) {\n    case 1:\n    echo \"one\";  break;\n    case 2: case 3:\n    echo \"two or three\"; break;\n    default:\n    echo \"other\";\n}\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "Đoạn mã trên bị sai cú pháp",
        "multiline": false
      },
      "B": {
        "text": "Không in ra gì cả",
        "multiline": false
      },
      "C": {
        "text": "one",
        "multiline": false
      },
      "D": {
        "text": "two or three",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Gộp case 2: case 3: cho phép nhiều giá trị cùng dùng chung một nhánh lệnh -> \"two or three\".",
    "note": "",
    "searchText": "câu 97 tt 127 đoạn mã:\n<?php\n          $a = 2;\n        switch ($a) {\n                           case 1:\n                                        echo \"one\";  break;\n                           case 2: case 3:\n                                      echo \"two or three\"; break;\n                          default:\n                                       echo \"other\";\n                          }\n?> đoạn mã trên bị sai cú pháp không in ra gì cả one two or three   gộp case 2: case 3: cho phép nhiều giá trị cùng dùng chung một nhánh lệnh -> \"two or three\"."
  },
  {
    "id": 98,
    "tt": 128,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Khi dùng $_REQUEST['name'], biến này sẽ nhận dữ liệu từ:"
      }
    ],
    "options": {
      "A": {
        "text": "Chỉ GET",
        "multiline": false
      },
      "B": {
        "text": "Chỉ POST",
        "multiline": false
      },
      "C": {
        "text": "GET hoặc POST hoặc COOKIE",
        "multiline": false
      },
      "D": {
        "text": "Chỉ COOKIE",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "$_REQUEST gom dữ liệu từ GET, POST và COOKIE (phụ thuộc cấu hình request_order trong php.ini).",
    "note": "",
    "searchText": "câu 98 tt 128 khi dùng $_request['name'], biến này sẽ nhận dữ liệu từ: chỉ get chỉ post get hoặc post hoặc cookie chỉ cookie   $_request gom dữ liệu từ get, post và cookie (phụ thuộc cấu hình request_order trong php.ini)."
  },
  {
    "id": 99,
    "tt": 129,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code nào sau đây đúng để kiểm tra nút submit đã được bấm (method POST)?"
      }
    ],
    "options": {
      "A": {
        "text": "if ($_POST['submit']) { ... }",
        "multiline": false
      },
      "B": {
        "text": "if (isset($_POST['submit'])) { ... }",
        "multiline": false
      },
      "C": {
        "text": "if (!empty($_POST)) { ... }",
        "multiline": false
      },
      "D": {
        "text": "if ($_SERVER['REQUEST_METHOD'] = 'POST') { ... }",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Dùng isset($_POST[\"submit\"]) để kiểm tra chắc chắn nút submit đã được gửi qua POST.",
    "note": "",
    "searchText": "câu 99 tt 129 đoạn code nào sau đây đúng để kiểm tra nút submit đã được bấm (method post)? if ($_post['submit']) { ... } if (isset($_post['submit'])) { ... } if (!empty($_post)) { ... } if ($_server['request_method'] = 'post') { ... }   dùng isset($_post[\"submit\"]) để kiểm tra chắc chắn nút submit đã được gửi qua post."
  },
  {
    "id": 100,
    "tt": 130,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Khi dùng form với method=\"post\" và file upload, nếu bỏ enctype=\"multipart/form-data\" thì:"
      }
    ],
    "options": {
      "A": {
        "text": "Vẫn upload bình thường",
        "multiline": false
      },
      "B": {
        "text": "$_POST chứa file content",
        "multiline": false
      },
      "C": {
        "text": "Trình duyệt báo lỗi",
        "multiline": false
      },
      "D": {
        "text": "$_FILES rỗng và file không upload đúng",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Thiếu enctype=\"multipart/form-data\", trình duyệt không mã hóa nội dung file nên $_FILES rỗng.",
    "note": "",
    "searchText": "câu 100 tt 130 khi dùng form với method=\"post\" và file upload, nếu bỏ enctype=\"multipart/form-data\" thì: vẫn upload bình thường $_post chứa file content trình duyệt báo lỗi $_files rỗng và file không upload đúng   thiếu enctype=\"multipart/form-data\", trình duyệt không mã hóa nội dung file nên $_files rỗng."
  },
  {
    "id": 101,
    "tt": 131,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Cho đoạn code:"
      },
      {
        "type": "code",
        "value": "<form method=\"post\" action=\"\">\n     <input type=\"text\" name=\"user\" />\n     <button type=\"submit\" name=\"btn\">Send</button>\n</form>\n\n<?php\n      if (isset($_POST['btn'])) {\n      echo $_POST['user'];\n}\n?>"
      },
      {
        "type": "text",
        "value": "Khi người dùng không nhập gì và bấm Send, kết quả sẽ là:"
      }
    ],
    "options": {
      "A": {
        "text": "In chuỗi rỗng",
        "multiline": false
      },
      "B": {
        "text": "Lỗi undefined index",
        "multiline": false
      },
      "C": {
        "text": "Không thực thi lệnh echo",
        "multiline": false
      },
      "D": {
        "text": "In chữ \"0\"",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Ô input name=\"user\" vẫn được gửi lên dưới dạng chuỗi rỗng \"\" nên echo in chuỗi rỗng.",
    "note": "",
    "searchText": "câu 101 tt 131 cho đoạn code:\n<form method=\"post\" action=\"\">\n     <input type=\"text\" name=\"user\" />\n     <button type=\"submit\" name=\"btn\">send</button>\n</form>\n<?php\n      if (isset($_post['btn'])) {\n      echo $_post['user'];\n}\n?>\nkhi người dùng không nhập gì và bấm send, kết quả sẽ là: in chuỗi rỗng lỗi undefined index không thực thi lệnh echo in chữ \"0\"   ô input name=\"user\" vẫn được gửi lên dưới dạng chuỗi rỗng \"\" nên echo in chuỗi rỗng."
  },
  {
    "id": 102,
    "tt": 132,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code sau sẽ in ra gì khi truy cập URL: page.php?x=5&y=2"
      },
      {
        "type": "code",
        "value": "<?php\necho $_GET['x'] + $_GET['y'];\n?>"
      }
    ],
    "options": {
      "A": {
        "text": "52",
        "multiline": false
      },
      "B": {
        "text": "7",
        "multiline": false
      },
      "C": {
        "text": "Lỗi",
        "multiline": false
      },
      "D": {
        "text": "5 + 2",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Toán tử + ép 2 chuỗi \"5\" và \"2\" từ $_GET thành số nguyên rồi cộng lại -> 7.",
    "note": "",
    "searchText": "câu 102 tt 132 đoạn code sau sẽ in ra gì khi truy cập url: page.php?x=5&y=2\n<?php\n     echo $_get['x'] + $_get['y'];\n?> 52 7 lỗi 5 + 2   toán tử + ép 2 chuỗi \"5\" và \"2\" từ $_get thành số nguyên rồi cộng lại -> 7."
  },
  {
    "id": 103,
    "tt": 133,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code:"
      },
      {
        "type": "code",
        "value": "<?php\n$val = filter_var('123abc',FILTER_VALIDATE_INT);\nvar_dump($val);\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả var_dump là:"
      }
    ],
    "options": {
      "A": {
        "text": "int(123)",
        "multiline": false
      },
      "B": {
        "text": "bool(false)",
        "multiline": false
      },
      "C": {
        "text": "string(\"123abc\")",
        "multiline": false
      },
      "D": {
        "text": "NULL",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "FILTER_VALIDATE_INT kiểm tra số nguyên nghiêm ngặt; \"123abc\" chứa chữ nên trả về bool(false).",
    "note": "",
    "searchText": "câu 103 tt 133 đoạn code:\n<?php\n $val = filter_var('123abc',filter_validate_int);\n var_dump($val);\n?>\nkết quả var_dump là: int(123) bool(false) string(\"123abc\") null   filter_validate_int kiểm tra số nguyên nghiêm ngặt; \"123abc\" chứa chữ nên trả về bool(false)."
  },
  {
    "id": 104,
    "tt": 134,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code:"
      },
      {
        "type": "code",
        "value": "<form method=\"post\" action=\"\">\n   <input type=\"text\" name=\"x\" value=\"10\" />\n   <input type=\"submit\" name=\"sub\" value=\"Go\" />\n</form>\n\n<?php\nif (isset($_POST['sub'])) {\n       $kq= $_POST['x'] * 2;\n       echo $kq;\n }\n?>"
      },
      {
        "type": "text",
        "value": "Nếu người dùng thay đổi input bằng JS thành \"abc\" rồi submit, kết quả:"
      }
    ],
    "options": {
      "A": {
        "text": "20",
        "multiline": false
      },
      "B": {
        "text": "abcabc",
        "multiline": false
      },
      "C": {
        "text": "abc",
        "multiline": false
      },
      "D": {
        "text": "0 or warning",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Nhân chuỗi chữ \"abc\" với 2 gây Warning và cho kết quả 0 trên PHP 7 (TypeError trên PHP 8).",
    "note": "Lưu ý trên PHP 7 cho kết quả 0 kèm Warning; từ PHP 8 trở lên phép nhân chuỗi không phải số với số gây TypeError.",
    "searchText": "câu 104 tt 134 đoạn code:\n<form method=\"post\" action=\"\">\n   <input type=\"text\" name=\"x\" value=\"10\" />\n   <input type=\"submit\" name=\"sub\" value=\"go\" />\n</form>\n<?php\n         if (isset($_post['sub'])) {\n                $kq= $_post['x'] * 2;\n                echo $kq;\n          }\n?>\nnếu người dùng thay đổi input bằng js thành \"abc\" rồi submit, kết quả: 20 abcabc abc 0 or warning  lưu ý trên php 7 cho kết quả 0 kèm warning; từ php 8 trở lên phép nhân chuỗi không phải số với số gây typeerror. nhân chuỗi chữ \"abc\" với 2 gây warning và cho kết quả 0 trên php 7 (typeerror trên php 8)."
  },
  {
    "id": 105,
    "tt": 135,
    "chapter": "form",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code:"
      },
      {
        "type": "code",
        "value": "<?php\n$ip = \"127.0.0.1\";\n if (filter_var($ip, FILTER_VALIDATE_IP))\n      echo \"Yes\";\nelse echo \"No\";\n?>"
      },
      {
        "type": "text",
        "value": "Sẽ in:"
      }
    ],
    "options": {
      "A": {
        "text": "Yes",
        "multiline": false
      },
      "B": {
        "text": "No",
        "multiline": false
      },
      "C": {
        "text": "Lỗi",
        "multiline": false
      },
      "D": {
        "text": "Không in gì",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "\"127.0.0.1\" là địa chỉ IPv4 hợp lệ nên FILTER_VALIDATE_IP trả về đúng -> in \"Yes\".",
    "note": "",
    "searchText": "câu 105 tt 135 đoạn code:\n<?php\n     $ip = \"127.0.0.1\";\n      if (filter_var($ip, filter_validate_ip))\n           echo \"yes\"; \n     else echo \"no\";\n?>\nsẽ in: yes no lỗi không in gì   \"127.0.0.1\" là địa chỉ ipv4 hợp lệ nên filter_validate_ip trả về đúng -> in \"yes\"."
  },
  {
    "id": 106,
    "tt": 136,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Cho đoạn code:"
      },
      {
        "type": "code",
        "value": "<?php\n$a = array('A','B','C');\n$a[] = 'D';\nprint_r($a);\n?>"
      },
      {
        "type": "text",
        "value": "Kết quả in ra là:"
      }
    ],
    "options": {
      "A": {
        "text": "Array ( [0]=>A [1]=>B [2]=>C )",
        "multiline": false
      },
      "B": {
        "text": "Array ( [0]=>A [1]=>B [2]=>C [3]=>D )",
        "multiline": false
      },
      "C": {
        "text": "Array ( [1]=>A [2]=>B [3]=>C [4]=>D )",
        "multiline": false
      },
      "D": {
        "text": "Lỗi cú pháp",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Cú pháp $a[] = \"D\" tự động thêm \"D\" vào cuối mảng ở chỉ số kế tiếp [3].",
    "note": "",
    "searchText": "câu 106 tt 136 cho đoạn code:\n<?php\n     $a = array('a','b','c');\n     $a[] = 'd';\n     print_r($a);\n?>\nkết quả in ra là: array ( [0]=>a [1]=>b [2]=>c ) array ( [0]=>a [1]=>b [2]=>c [3]=>d ) array ( [1]=>a [2]=>b [3]=>c [4]=>d ) lỗi cú pháp   cú pháp $a[] = \"d\" tự động thêm \"d\" vào cuối mảng ở chỉ số kế tiếp [3]."
  },
  {
    "id": 107,
    "tt": 137,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Hàm explode(\"/\", \"26/03/2024\") trả về mảng có phần tử đầu tiên là:"
      }
    ],
    "options": {
      "A": {
        "text": "\"26\"",
        "multiline": false
      },
      "B": {
        "text": "26",
        "multiline": false
      },
      "C": {
        "text": "\"/\"",
        "multiline": false
      },
      "D": {
        "text": "\"03\"",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "explode() tách chuỗi theo dấu \"/\" và luôn trả về mảng các chuỗi -> phần tử [0] là \"26\".",
    "note": "",
    "searchText": "câu 107 tt 137 hàm explode(\"/\", \"26/03/2024\") trả về mảng có phần tử đầu tiên là: \"26\" 26 \"/\" \"03\"   explode() tách chuỗi theo dấu \"/\" và luôn trả về mảng các chuỗi -> phần tử [0] là \"26\"."
  },
  {
    "id": 108,
    "tt": 138,
    "chapter": "mang-chuoi",
    "segments": [
      {
        "type": "text",
        "value": "Hàm nào dùng để chuyển ký tự đầu tiên của chuỗi thành chữ hoa?"
      }
    ],
    "options": {
      "A": {
        "text": "strtoupper()",
        "multiline": false
      },
      "B": {
        "text": "ucwords()",
        "multiline": false
      },
      "C": {
        "text": "strtoupper_first()",
        "multiline": false
      },
      "D": {
        "text": "ucfirst()",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "ucfirst() viết hoa chữ cái đầu chuỗi; ucwords() viết hoa chữ cái đầu của từng từ.",
    "note": "",
    "searchText": "câu 108 tt 138 hàm nào dùng để chuyển ký tự đầu tiên của chuỗi thành chữ hoa? strtoupper() ucwords() strtoupper_first() ucfirst()   ucfirst() viết hoa chữ cái đầu chuỗi; ucwords() viết hoa chữ cái đầu của từng từ."
  },
  {
    "id": 109,
    "tt": 139,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Khi xử lý nhiều file upload, để lặp qua các file theo chỉ số ta dùng:"
      }
    ],
    "options": {
      "A": {
        "text": "foreach($_FILES['file'] as $f)",
        "multiline": false
      },
      "B": {
        "text": "for($i=0;$i<count($_FILES);$i++)",
        "multiline": false
      },
      "C": {
        "text": "while(upload()){}",
        "multiline": false
      },
      "D": {
        "text": "foreach($_FILES['file']['error'] as $key => $err) { ... }",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Duyệt $_FILES[\"file\"][\"error\"] theo cặp $key => $err giúp đồng bộ chỉ số với name và tmp_name.",
    "note": "",
    "searchText": "câu 109 tt 139 khi xử lý nhiều file upload, để lặp qua các file theo chỉ số ta dùng: foreach($_files['file'] as $f) for($i=0;$i<count($_files);$i++) while(upload()){} foreach($_files['file']['error'] as $key => $err) { ... }   duyệt $_files[\"file\"][\"error\"] theo cặp $key => $err giúp đồng bộ chỉ số với name và tmp_name."
  },
  {
    "id": 110,
    "tt": 140,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Lệnh nào kiểm tra file đã tồn tại trước khi gọi move_uploaded_file để tránh ghi đè?"
      }
    ],
    "options": {
      "A": {
        "text": "file_exists($target)",
        "multiline": false
      },
      "B": {
        "text": "basename($target)",
        "multiline": false
      },
      "C": {
        "text": "pathinfo($target)",
        "multiline": false
      },
      "D": {
        "text": "is_uploaded_file($target)",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Kiểm tra file_exists($target) trước khi lưu file để phát hiện trùng tên và tránh ghi đè.",
    "note": "",
    "searchText": "câu 110 tt 140 lệnh nào kiểm tra file đã tồn tại trước khi gọi move_uploaded_file để tránh ghi đè? file_exists($target) basename($target) pathinfo($target) is_uploaded_file($target)   kiểm tra file_exists($target) trước khi lưu file để phát hiện trùng tên và tránh ghi đè."
  },
  {
    "id": 111,
    "tt": 141,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Hàm basename($path, \".jpg\") sẽ:"
      }
    ],
    "options": {
      "A": {
        "text": "Trả về phần mở rộng",
        "multiline": false
      },
      "B": {
        "text": "Luôn trả về NULL nếu không phải .jpg",
        "multiline": false
      },
      "C": {
        "text": "Trả về tên file không phần mở rộng .jpg nếu có",
        "multiline": false
      },
      "D": {
        "text": "Xóa file có phần mở rộng là .jpg",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Nếu tên file kết thúc bằng \".jpg\", basename($path, \".jpg\") sẽ bỏ hậu tố đó ra khỏi kết quả.",
    "note": "",
    "searchText": "câu 111 tt 141 hàm basename($path, \".jpg\") sẽ: trả về phần mở rộng luôn trả về null nếu không phải .jpg trả về tên file không phần mở rộng .jpg nếu có xóa file có phần mở rộng là .jpg   nếu tên file kết thúc bằng \".jpg\", basename($path, \".jpg\") sẽ bỏ hậu tố đó ra khỏi kết quả."
  },
  {
    "id": 112,
    "tt": 142,
    "chapter": "file-upload",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn code nào đúng để từ $_FILES['f'] lấy kích thước (KB) và in?"
      }
    ],
    "options": {
      "A": {
        "text": "echo $_FILES['f']['size'] / 1024 . \" Kb\";",
        "multiline": false
      },
      "B": {
        "text": "echo filesize($_FILES['f']['tmp_name']) . \" Kb\";",
        "multiline": false
      },
      "C": {
        "text": "echo $_FILES['f']['size'] . \" Kb\";",
        "multiline": false
      },
      "D": {
        "text": "echo round($_FILES['f']['size'] / 1024, 2) . \" Kb\";",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "$_FILES[\"f\"][\"size\"] tính bằng byte nên chia 1024 ra KB, hàm round(..., 2) làm tròn 2 chữ số.",
    "note": "Lưu ý A cũng tính ra KB nhưng không làm tròn; D dùng round(..., 2) nên là đáp án chuẩn trong file gốc.",
    "searchText": "câu 112 tt 142 đoạn code nào đúng để từ $_files['f'] lấy kích thước (kb) và in? echo $_files['f']['size'] / 1024 . \" kb\"; echo filesize($_files['f']['tmp_name']) . \" kb\"; echo $_files['f']['size'] . \" kb\"; echo round($_files['f']['size'] / 1024, 2) . \" kb\";  lưu ý a cũng tính ra kb nhưng không làm tròn; d dùng round(..., 2) nên là đáp án chuẩn trong file gốc. $_files[\"f\"][\"size\"] tính bằng byte nên chia 1024 ra kb, hàm round(..., 2) làm tròn 2 chữ số."
  },
  {
    "id": 113,
    "tt": 143,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Đoạn nào dùng MySQLi procedural để chọn database đúng?"
      }
    ],
    "options": {
      "A": {
        "text": "mysqli_select_db($conn, 'mydb');",
        "multiline": false
      },
      "B": {
        "text": "$conn->select_db('mydb');",
        "multiline": false
      },
      "C": {
        "text": "mysql_select_db('mydb');",
        "multiline": false
      },
      "D": {
        "text": "PDO->selectDB('mydb');",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Hàm thủ tục chọn CSDL trong MySQLi là mysqli_select_db($conn, \"tên_db\") (tham số $conn trước).",
    "note": "",
    "searchText": "câu 113 tt 143 đoạn nào dùng mysqli procedural để chọn database đúng? mysqli_select_db($conn, 'mydb'); $conn->select_db('mydb'); mysql_select_db('mydb'); pdo->selectdb('mydb');   hàm thủ tục chọn csdl trong mysqli là mysqli_select_db($conn, \"tên_db\") (tham số $conn trước)."
  },
  {
    "id": 114,
    "tt": 144,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Để kiểm tra xem một biến kết quả MySQLi có bất kỳ hàng nào trước khi while fetch, viết:"
      }
    ],
    "options": {
      "A": {
        "text": "while(mysqli_num_rows($result)) { ... }",
        "multiline": false
      },
      "B": {
        "text": "if(mysqli_num_rows($result) > 0) { while($row = mysqli_fetch_assoc($result)) {...} }",
        "multiline": false
      },
      "C": {
        "text": "if($result) while($row = mysqli_fetch_assoc($result)) {...}",
        "multiline": false
      },
      "D": {
        "text": "if($result->count > 0) { ... }",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "Kiểm tra mysqli_num_rows($result) > 0 trước khi lặp while($row = mysqli_fetch_assoc($result)).",
    "note": "",
    "searchText": "câu 114 tt 144 để kiểm tra xem một biến kết quả mysqli có bất kỳ hàng nào trước khi while fetch, viết: while(mysqli_num_rows($result)) { ... } if(mysqli_num_rows($result) > 0) { while($row = mysqli_fetch_assoc($result)) {...} } if($result) while($row = mysqli_fetch_assoc($result)) {...} if($result->count > 0) { ... }   kiểm tra mysqli_num_rows($result) > 0 trước khi lặp while($row = mysqli_fetch_assoc($result))."
  },
  {
    "id": 115,
    "tt": 145,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Khi gọi mysqli_num_rows($result) thì giá trị trả về là:"
      }
    ],
    "options": {
      "A": {
        "text": "Số cột trong result set",
        "multiline": false
      },
      "B": {
        "text": "Số hàng (dòng) trong result set",
        "multiline": false
      },
      "C": {
        "text": "Kích thước bộ nhớ của result set",
        "multiline": false
      },
      "D": {
        "text": "Số bytes của result set",
        "multiline": false
      }
    },
    "answer": "B",
    "supplemented": false,
    "explanation": "mysqli_num_rows() trả về tổng số hàng (dòng) trong tập kết quả (result set).",
    "note": "",
    "searchText": "câu 115 tt 145 khi gọi mysqli_num_rows($result) thì giá trị trả về là: số cột trong result set số hàng (dòng) trong result set kích thước bộ nhớ của result set số bytes của result set   mysqli_num_rows() trả về tổng số hàng (dòng) trong tập kết quả (result set)."
  },
  {
    "id": 116,
    "tt": 146,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Trong PHP, xét đoạn mã sau:"
      },
      {
        "type": "code",
        "value": "<?php\n $kq = mysqli_query($conn, \"SELECT * FROM Nhanvien\");\necho gettype($kq);\n?>"
      },
      {
        "type": "text",
        "value": "Giá trị được in ra bởi hàm gettype($kq) là gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Boolean",
        "multiline": false
      },
      "B": {
        "text": "String",
        "multiline": false
      },
      "C": {
        "text": "Object",
        "multiline": false
      },
      "D": {
        "text": "Array",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Với truy vấn SELECT thành công, mysqli_query() trả về đối tượng mysqli_result (kiểu Object).",
    "note": "",
    "searchText": "câu 116 tt 146 trong php, xét đoạn mã sau:\n<?php\n      $kq = mysqli_query($conn, \"select * from nhanvien\");\n     echo gettype($kq);\n?>\ngiá trị được in ra bởi hàm gettype($kq) là gì? boolean string object array   với truy vấn select thành công, mysqli_query() trả về đối tượng mysqli_result (kiểu object)."
  },
  {
    "id": 117,
    "tt": 147,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Trong PHP, xét đoạn mã sau:"
      },
      {
        "type": "code",
        "value": "<?php\n$kq = mysqli_query($conn, \"SELECT COUNT(*) FROM Nhanvien\");\n$row = mysqli_fetch_row($kq);\necho $row[0];\n?>"
      },
      {
        "type": "text",
        "value": "Đoạn mã trên sẽ in ra kết quả gì?"
      }
    ],
    "options": {
      "A": {
        "text": "Số lượng bản ghi trong bảng Nhanvien",
        "multiline": false
      },
      "B": {
        "text": "Mảng chứa toàn bộ dữ liệu của bảng Nhanvien",
        "multiline": false
      },
      "C": {
        "text": "Giá trị boolean (true/false)",
        "multiline": false
      },
      "D": {
        "text": "Tên của bảng Nhanvien",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "COUNT(*) đếm số bản ghi; mysqli_fetch_row() trả mảng chỉ số nên $row[0] là tổng số dòng.",
    "note": "",
    "searchText": "câu 117 tt 147 trong php, xét đoạn mã sau:\n<?php\n   $kq = mysqli_query($conn, \"select count(*) from nhanvien\");\n   $row = mysqli_fetch_row($kq);\n   echo $row[0];\n?>\nđoạn mã trên sẽ in ra kết quả gì? số lượng bản ghi trong bảng nhanvien mảng chứa toàn bộ dữ liệu của bảng nhanvien giá trị boolean (true/false) tên của bảng nhanvien   count(*) đếm số bản ghi; mysqli_fetch_row() trả mảng chỉ số nên $row[0] là tổng số dòng."
  },
  {
    "id": 118,
    "tt": 148,
    "chapter": "mysql",
    "segments": [
      {
        "type": "text",
        "value": "Trong PHP, xét đoạn mã sau:"
      },
      {
        "type": "code",
        "value": "<?php\n$kq = mysqli_query($conn, \"SELECT * FROM users\");\nif (mysqli_num_rows($kq) > 0) echo \"Yes\";\n?>"
      },
      {
        "type": "text",
        "value": "Đoạn mã trên sẽ in ra \"Yes\" khi nào?"
      }
    ],
    "options": {
      "A": {
        "text": "Khi bảng users không tồn tại",
        "multiline": false
      },
      "B": {
        "text": "Khi kết nối cơ sở dữ liệu thành công",
        "multiline": false
      },
      "C": {
        "text": "Khi bảng users có ít nhất một bản ghi",
        "multiline": false
      },
      "D": {
        "text": "Khi câu lệnh SQL thực thi thành công",
        "multiline": false
      }
    },
    "answer": "C",
    "supplemented": false,
    "explanation": "Điều kiện mysqli_num_rows($kq) > 0 chỉ đúng khi bảng users có ít nhất 1 bản ghi trả về.",
    "note": "",
    "searchText": "câu 118 tt 148 trong php, xét đoạn mã sau:\n<?php\n    $kq = mysqli_query($conn, \"select * from users\");\n    if (mysqli_num_rows($kq) > 0) echo \"yes\";\n?>\nđoạn mã trên sẽ in ra \"yes\" khi nào? khi bảng users không tồn tại khi kết nối cơ sở dữ liệu thành công khi bảng users có ít nhất một bản ghi khi câu lệnh sql thực thi thành công   điều kiện mysqli_num_rows($kq) > 0 chỉ đúng khi bảng users có ít nhất 1 bản ghi trả về."
  },
  {
    "id": 119,
    "tt": 149,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Cho đoạn Code sau"
      },
      {
        "type": "code",
        "value": "<?php\nsession_start();\n$_SESSION['count'] = $_SESSION['count'] ?? 0;\n$_SESSION['count']++;\n\nif ($_SESSION['count'] == 3) {\n    session_destroy();\n}\necho $_SESSION['count'];\n?>"
      },
      {
        "type": "text",
        "value": "Khi người dùng truy cập trang này liên tiếp 4 lần (không đóng trình duyệt), kết quả hiển thị ở lần truy cập thứ 4 là gì?"
      }
    ],
    "options": {
      "A": {
        "text": "1",
        "multiline": false
      },
      "B": {
        "text": "4",
        "multiline": false
      },
      "C": {
        "text": "0",
        "multiline": false
      },
      "D": {
        "text": "Lỗi undefined index",
        "multiline": false
      }
    },
    "answer": "A",
    "supplemented": false,
    "explanation": "Lần 3 tăng lên 3 rồi session_destroy(); lần 4 là phiên mới nên đếm lại từ 0 + 1 = 1.",
    "note": "Lần 1: 0->1; lần 2: 1->2; lần 3: 2->3 rồi session_destroy(); lần 4: session mới nên quay lại 1.",
    "searchText": "câu 119 tt 149 cho đoạn code sau\n<?php\nsession_start();\n$_session['count'] = $_session['count'] ?? 0;\n$_session['count']++;\n\nif ($_session['count'] == 3) {\n    session_destroy();\n}\necho $_session['count'];\n?>\nkhi người dùng truy cập trang này liên tiếp 4 lần (không đóng trình duyệt), kết quả hiển thị ở lần truy cập thứ 4 là gì? 1 4 0 lỗi undefined index  lần 1: 0->1; lần 2: 1->2; lần 3: 2->3 rồi session_destroy(); lần 4: session mới nên quay lại 1. lần 3 tăng lên 3 rồi session_destroy(); lần 4 là phiên mới nên đếm lại từ 0 + 1 = 1."
  },
  {
    "id": 120,
    "tt": 150,
    "chapter": "session",
    "segments": [
      {
        "type": "text",
        "value": "Khi nào session sẽ hết hạn?"
      }
    ],
    "options": {
      "A": {
        "text": "Khi người dùng đóng trình duyệt (nếu dùng session cookie)",
        "multiline": false
      },
      "B": {
        "text": "Sau một khoảng thời gian không hoạt động",
        "multiline": false
      },
      "C": {
        "text": "Khi gọi hàm session_destroy()",
        "multiline": false
      },
      "D": {
        "text": "Tất cả đều đúng",
        "multiline": false
      }
    },
    "answer": "D",
    "supplemented": false,
    "explanation": "Session kết thúc khi đóng trình duyệt (cookie phiên), hết timeout không hoạt động, hoặc gọi session_destroy().",
    "note": "",
    "searchText": "câu 120 tt 150 khi nào session sẽ hết hạn? khi người dùng đóng trình duyệt (nếu dùng session cookie) sau một khoảng thời gian không hoạt động khi gọi hàm session_destroy() tất cả đều đúng   session kết thúc khi đóng trình duyệt (cookie phiên), hết timeout không hoạt động, hoặc gọi session_destroy()."
  }
];
