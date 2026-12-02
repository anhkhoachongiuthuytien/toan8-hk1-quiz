// Dữ liệu đề cương Ôn tập Cuối Học kì I - Toán 8 (Phần Đại số)
window.QUIZ_DATA = {
  "title": "ÔN TẬP CUỐI HỌC KÌ I",
  "subtitle": "Môn: Toán – Lớp 8 – Phần Đại số",
  "year": "Năm học 2026 – 2027",
  "durationMinutes": 90,
  "pointsPerQuestion": 0.2,
  "theory": [
    {
      "chapter": 1,
      "title": "Chương 1. Đa thức và hằng đẳng thức",
      "sections": [
        {
          "heading": "Nhân, chia đa thức",
          "body": "Nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích. Khi nhân hai đa thức, nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi thu gọn. Khi mọi hạng tử của đa thức đều chia hết cho đơn thức khác không, chia từng hạng tử cho đơn thức đó rồi cộng các thương."
        },
        {
          "heading": "Bảy hằng đẳng thức đáng nhớ",
          "formulas": [
            {
              "name": "Bình phương của một tổng",
              "latex": "(A+B)^{2} = A^{2} + 2AB + B^{2}"
            },
            {
              "name": "Bình phương của một hiệu",
              "latex": "(A-B)^{2} = A^{2} - 2AB + B^{2}"
            },
            {
              "name": "Hiệu hai bình phương",
              "latex": "A^{2} - B^{2} = (A-B)(A+B)"
            },
            {
              "name": "Lập phương của một tổng",
              "latex": "(A+B)^{3} = A^{3} + 3A^{2}B + 3AB^{2} + B^{3}"
            },
            {
              "name": "Lập phương của một hiệu",
              "latex": "(A-B)^{3} = A^{3} - 3A^{2}B + 3AB^{2} - B^{3}"
            },
            {
              "name": "Tổng hai lập phương",
              "latex": "A^{3} + B^{3} = (A+B)(A^{2} - AB + B^{2})"
            },
            {
              "name": "Hiệu hai lập phương",
              "latex": "A^{3} - B^{3} = (A-B)(A^{2} + AB + B^{2})"
            }
          ]
        },
        {
          "heading": "Phân tích đa thức thành nhân tử",
          "body": "Tìm nhân tử chung trước; nếu chưa được, thử nhận dạng hằng đẳng thức hoặc nhóm các hạng tử. Có thể phối hợp nhiều cách. Kiểm tra kết quả bằng cách nhân ngược lại."
        }
      ]
    },
    {
      "chapter": 2,
      "title": "Chương 2. Phân thức đại số",
      "sections": [
        {
          "heading": "Điều kiện xác định và rút gọn",
          "body": "Mẫu của mỗi phân thức phải khác $0$. Phân tích tử và mẫu thành nhân tử rồi khử nhân tử chung; không khử các hạng tử trong một tổng. Giữ điều kiện của biểu thức ban đầu, kể cả khi mẫu đã được khử."
        },
        {
          "heading": "Cộng, trừ phân thức",
          "body": "Quy đồng nếu khác mẫu, rồi cộng hoặc trừ các tử và giữ nguyên mẫu chung."
        },
        {
          "heading": "Nhân, chia phân thức",
          "body": "Nhân tử với tử, mẫu với mẫu. Khi chia, nhân với phân thức nghịch đảo của số chia; ngoài các điều kiện về mẫu, tử của số chia phải khác $0$."
        },
        {
          "heading": "Rút gọn biểu thức hữu tỉ",
          "body": "Ghi điều kiện xác định, thực hiện phép tính theo đúng thứ tự, rút gọn và đối chiếu điều kiện trước khi thay giá trị của biến."
        }
      ]
    }
  ],
  "questions": [
    {
      "id": 1,
      "chapter": 1,
      "level": "NB",
      "question": "Kết quả của $(-3x^{2})(2xy)$ là:",
      "options": {
        "A": "$6x^{3}y$",
        "B": "$-6x^{3}y$",
        "C": "$-6x^{2}y$",
        "D": "$-x^{3}y$"
      },
      "answer": "B",
      "explanation": "Nhân hệ số được $-6$ và cộng số mũ của $x$ được $3$."
    },
    {
      "id": 2,
      "chapter": 1,
      "level": "NB",
      "question": "Đẳng thức nào đúng?",
      "options": {
        "A": "$(a+b)^{2}=a^{2}+b^{2}$",
        "B": "$(a+b)^{2}=a^{2}+ab+b^{2}$",
        "C": "$(a+b)^{2}=a^{2}-2ab+b^{2}$",
        "D": "$(a+b)^{2}=a^{2}+2ab+b^{2}$"
      },
      "answer": "D",
      "explanation": "Bình phương của tổng có hạng tử giữa là $2ab$."
    },
    {
      "id": 3,
      "chapter": 1,
      "level": "NB",
      "question": "Kết quả phân tích $x^{2}-25$ thành nhân tử là:",
      "options": {
        "A": "$(x-5)(x+5)$",
        "B": "$(x-5)^{2}$",
        "C": "$(x+5)^{2}$",
        "D": "$(x-25)(x+1)$"
      },
      "answer": "A",
      "explanation": "Dùng hiệu hai bình phương với $25=5^{2}$."
    },
    {
      "id": 4,
      "chapter": 1,
      "level": "NB",
      "question": "Hệ số của hạng tử chứa $a^{2}b$ trong khai triển $(a-b)^{3}$ là:",
      "options": {
        "A": "$3$",
        "B": "$-1$",
        "C": "$1$",
        "D": "$-3$"
      },
      "answer": "D",
      "explanation": "Hạng tử chứa $a^{2}b$ là $-3a^{2}b$."
    },
    {
      "id": 5,
      "chapter": 1,
      "level": "NB",
      "question": "Đa thức $u^{3}+v^{3}$ bằng:",
      "options": {
        "A": "$(u+v)(u^{2}+uv+v^{2})$",
        "B": "$(u+v)(u^{2}-uv+v^{2})$",
        "C": "$(u-v)(u^{2}+uv+v^{2})$",
        "D": "$(u+v)(u^{2}-v^{2})$"
      },
      "answer": "B",
      "explanation": "Tổng hai lập phương có nhân tử $u+v$ và nhân tử còn lại là $u^{2}-uv+v^{2}$."
    },
    {
      "id": 6,
      "chapter": 1,
      "level": "NB",
      "question": "Trong các nhân tử chung của $8x^{3}y^{2}$ và $12x^{2}y^{3}$ có hệ số nguyên dương và cho hai thương có hệ số nguyên, nhân tử có hệ số lớn nhất và số mũ của mỗi biến lớn nhất có thể là:",
      "options": {
        "A": "$4xy^{2}$",
        "B": "$8x^{2}y^{2}$",
        "C": "$4x^{2}y^{2}$",
        "D": "$4x^{3}y^{3}$"
      },
      "answer": "C",
      "explanation": "Ước chung lớn nhất của $8$ và $12$ là $4$; số mũ chung lớn nhất của mỗi biến là $2$."
    },
    {
      "id": 7,
      "chapter": 1,
      "level": "NB",
      "question": "Thương của $15x^{4}y^{3}$ cho $5x^{2}y$ là:",
      "options": {
        "A": "$3x^{2}y^{3}$",
        "B": "$10x^{2}y^{2}$",
        "C": "$3x^{6}y^{4}$",
        "D": "$3x^{2}y^{2}$"
      },
      "answer": "D",
      "explanation": "Chia hệ số và trừ số mũ: $15:5=3$, $4-2=2$, $3-1=2$."
    },
    {
      "id": 8,
      "chapter": 2,
      "level": "NB",
      "question": "Điều kiện xác định của $\\frac{2x+1}{x-4}$ là:",
      "options": {
        "A": "$x\\neq -4$",
        "B": "$x\\neq -\\frac{1}{2}$",
        "C": "$x\\neq 0$",
        "D": "$x\\neq 4$"
      },
      "answer": "D",
      "explanation": "Mẫu $x-4$ phải khác $0$."
    },
    {
      "id": 9,
      "chapter": 2,
      "level": "NB",
      "question": "Phân thức đối của $\\frac{a+1}{a-2}$ là:",
      "options": {
        "A": "$\\frac{a-2}{a+1}$",
        "B": "$\\frac{a-1}{a-2}$",
        "C": "$\\frac{-a-1}{a-2}$",
        "D": "$\\frac{a+1}{a+2}$"
      },
      "answer": "C",
      "explanation": "Đổi dấu tử số và giữ nguyên mẫu."
    },
    {
      "id": 10,
      "chapter": 2,
      "level": "NB",
      "question": "Mẫu thức chung có bậc nhỏ nhất của hai phân thức có mẫu $x-2$ và $(x-2)^{2}$ là:",
      "options": {
        "A": "$x-2$",
        "B": "$(x-2)^{3}$",
        "C": "$(x-2)^{2}$",
        "D": "$x^{2}-4$"
      },
      "answer": "C",
      "explanation": "Mẫu $(x-2)^{2}$ đã chứa nhân tử $x-2$."
    },
    {
      "id": 11,
      "chapter": 2,
      "level": "NB",
      "question": "Với $x\\neq 0$, tổng $\\frac{2}{x}+\\frac{5}{x}$ bằng:",
      "options": {
        "A": "$\\frac{7}{2x}$",
        "B": "$\\frac{10}{x}$",
        "C": "$\\frac{7}{x^{2}}$",
        "D": "$\\frac{7}{x}$"
      },
      "answer": "D",
      "explanation": "Cộng hai tử số được $7$ và giữ nguyên mẫu $x$."
    },
    {
      "id": 12,
      "chapter": 2,
      "level": "NB",
      "question": "Với $x\\neq 0$, biểu thức $\\frac{3}{x}$ chia cho $\\frac{2}{x}$ bằng tích nào?",
      "options": {
        "A": "$\\frac{x}{3}\\cdot \\frac{2}{x}$",
        "B": "$\\frac{3}{x}\\cdot \\frac{2}{x}$",
        "C": "$\\frac{3}{x}\\cdot \\frac{x}{2}$",
        "D": "$\\frac{x}{3}\\cdot \\frac{x}{2}$"
      },
      "answer": "C",
      "explanation": "Nghịch đảo của $\\frac{2}{x}$ là $\\frac{x}{2}$."
    },
    {
      "id": 13,
      "chapter": 2,
      "level": "NB",
      "question": "Với $x\\neq 2$, rút gọn $\\frac{3(x-2)}{5(x-2)}$ được:",
      "options": {
        "A": "$\\frac{5}{3}$",
        "B": "$\\frac{3}{5(x-2)}$",
        "C": "$\\frac{3(x-2)}{5}$",
        "D": "$\\frac{3}{5}$"
      },
      "answer": "D",
      "explanation": "Khử nhân tử chung $x-2$, khác $0$ theo giả thiết."
    },
    {
      "id": 14,
      "chapter": 1,
      "level": "NB",
      "question": "Nhân $2x$ với $x-3$ được:",
      "options": {
        "A": "$2x^{2}-6x$",
        "B": "$2x^{2}-3$",
        "C": "$2x^{2}+6x$",
        "D": "$2x-6x^{2}$"
      },
      "answer": "A",
      "explanation": "Nhân $2x$ lần lượt với $x$ và $-3$."
    },
    {
      "id": 15,
      "chapter": 2,
      "level": "NB",
      "question": "Để $\\frac{P}{Q}$ là một phân thức đại số, với $P$ và $Q$ là các đa thức, cần điều kiện nào?",
      "options": {
        "A": "$Q$ không phải là đa thức không.",
        "B": "$P$ không phải là đa thức không.",
        "C": "$P$ và $Q$ phải cùng bậc.",
        "D": "$Q$ phải là đơn thức."
      },
      "answer": "A",
      "explanation": "Mẫu không được là đa thức không; tử có thể là đa thức không."
    },
    {
      "id": 16,
      "chapter": 1,
      "level": "TH",
      "question": "Khai triển và thu gọn $(2x-3)(x+4)$ được:",
      "options": {
        "A": "$2x^{2}+11x-12$",
        "B": "$2x^{2}+x-12$",
        "C": "$2x^{2}+5x-12$",
        "D": "$2x^{2}+5x+12$"
      },
      "answer": "C",
      "explanation": "Nhân từng hạng tử rồi gộp $8x-3x=5x$."
    },
    {
      "id": 17,
      "chapter": 1,
      "level": "TH",
      "question": "Thu gọn $(3x-2)^{2}-(3x+2)^{2}$ được:",
      "options": {
        "A": "$-12x$",
        "B": "$-24x$",
        "C": "$24x$",
        "D": "$-8$"
      },
      "answer": "B",
      "explanation": "Hiệu hai bình phương bằng $(-4)(6x)=-24x$."
    },
    {
      "id": 18,
      "chapter": 1,
      "level": "TH",
      "question": "Phân tích $6x^{2}-24x+24$ thành tích của một hằng số và bình phương của một nhị thức được:",
      "options": {
        "A": "$6(x-4)^{2}$",
        "B": "$6(x+2)^{2}$",
        "C": "$6(x^{2}-4)$",
        "D": "$6(x-2)^{2}$"
      },
      "answer": "D",
      "explanation": "Đặt $6$ ra ngoài, rồi nhận ra $x^{2}-4x+4=(x-2)^{2}$."
    },
    {
      "id": 19,
      "chapter": 1,
      "level": "TH",
      "question": "Kết quả phân tích $2xy-6y+x-3$ thành nhân tử là:",
      "options": {
        "A": "$(x+3)(2y+1)$",
        "B": "$(x-3)(2y-1)$",
        "C": "$(x-6)(2y+1)$",
        "D": "$(x-3)(2y+1)$"
      },
      "answer": "D",
      "explanation": "Nhóm thành $2y(x-3)+(x-3)$ rồi đặt $x-3$ ra ngoài."
    },
    {
      "id": 20,
      "chapter": 1,
      "level": "TH",
      "question": "Thương của đa thức $12x^{3}y^{2}-8x^{2}y+4xy$ cho đơn thức $4xy$ là:",
      "options": {
        "A": "$3x^{2}y-2x+xy$",
        "B": "$3x^{2}y-2xy+1$",
        "C": "$3x^{2}y-2x+1$",
        "D": "$3x^{2}y-8x+1$"
      },
      "answer": "C",
      "explanation": "Chia ba hạng tử cho $4xy$, lần lượt được $3x^{2}y$, $-2x$ và $1$."
    },
    {
      "id": 21,
      "chapter": 2,
      "level": "TH",
      "question": "Phân thức $\\frac{x+2}{x^{2}-16}$ xác định khi và chỉ khi:",
      "options": {
        "A": "$x\\neq 4$ và $x\\neq -4$",
        "B": "$x\\neq 4$",
        "C": "$x\\neq -4$",
        "D": "$x\\neq -2$ và $x\\neq 4$"
      },
      "answer": "A",
      "explanation": "Mẫu $(x-4)(x+4)$ khác $0$ khi $x$ khác cả $4$ và $-4$."
    },
    {
      "id": 22,
      "chapter": 2,
      "level": "TH",
      "question": "Trên tập xác định của $\\frac{x^{2}-9}{x^{2}+6x+9}$, phân thức này rút gọn thành:",
      "options": {
        "A": "$\\frac{x-3}{x+3}$",
        "B": "$\\frac{x+3}{x-3}$",
        "C": "$\\frac{x-3}{x-3}$",
        "D": "$\\frac{x}{x+6}$"
      },
      "answer": "A",
      "explanation": "Khử một nhân tử $x+3$ trong $\\frac{(x-3)(x+3)}{(x+3)^{2}}$, giữ $x\\neq -3$."
    },
    {
      "id": 23,
      "chapter": 2,
      "level": "TH",
      "question": "Với $x\\neq 0$ và $x\\neq 2$, tổng $\\frac{2}{x}+\\frac{1}{x-2}$ bằng:",
      "options": {
        "A": "$\\frac{3x-2}{x(x-2)}$",
        "B": "$\\frac{3x-4}{x(x-2)}$",
        "C": "$\\frac{3}{x(x-2)}$",
        "D": "$\\frac{x-4}{x(x-2)}$"
      },
      "answer": "B",
      "explanation": "Quy đồng theo mẫu $x(x-2)$, tử số là $2(x-2)+x=3x-4$."
    },
    {
      "id": 24,
      "chapter": 2,
      "level": "TH",
      "question": "Với $x\\neq -1$ và $x\\neq 1$, hiệu $\\frac{3}{x+1}-\\frac{2}{x-1}$ bằng:",
      "options": {
        "A": "$\\frac{x-1}{x^{2}-1}$",
        "B": "$\\frac{5x-1}{x^{2}-1}$",
        "C": "$\\frac{x+5}{x^{2}-1}$",
        "D": "$\\frac{x-5}{x^{2}-1}$"
      },
      "answer": "D",
      "explanation": "Quy đồng theo mẫu $x^{2}-1$, tử số là $3(x-1)-2(x+1)=x-5$."
    },
    {
      "id": 25,
      "chapter": 2,
      "level": "TH",
      "question": "Trên tập xác định, tích $\\frac{x^{2}-1}{3x}\\cdot \\frac{6x}{x+1}$ rút gọn thành:",
      "options": {
        "A": "$2(x+1)$",
        "B": "$\\frac{x-1}{2}$",
        "C": "$2(x-1)$",
        "D": "$2(x^{2}-1)$"
      },
      "answer": "C",
      "explanation": "Tách $x^{2}-1=(x-1)(x+1)$ rồi khử $x+1$ và $x$, được $2(x-1)$."
    },
    {
      "id": 26,
      "chapter": 2,
      "level": "TH",
      "question": "Trên tập xác định, thương $\\frac{x^{2}-4}{x+3}:\\frac{x-2}{x+3}$ rút gọn thành:",
      "options": {
        "A": "$x-2$",
        "B": "$\\frac{x+2}{x+3}$",
        "C": "$(x+2)(x+3)$",
        "D": "$x+2$"
      },
      "answer": "D",
      "explanation": "Đảo số chia rồi khử $x+3$ và $x-2$; còn $x+2$."
    },
    {
      "id": 27,
      "chapter": 2,
      "level": "TH",
      "question": "Điều kiện xác định của biểu thức $\\frac{x+1}{x-2}:\\frac{x-3}{x+4}$ là:",
      "options": {
        "A": "$x\\neq 2$ và $x\\neq -4$",
        "B": "$x\\neq 2$, $x\\neq -4$ và $x\\neq 3$",
        "C": "$x\\neq 2$, $x\\neq -4$ và $x\\neq -1$",
        "D": "$x\\neq 2$ và $x\\neq 3$"
      },
      "answer": "B",
      "explanation": "Hai mẫu ban đầu đòi hỏi $x\\neq 2,-4$; số chia khác $0$ đòi hỏi thêm $x\\neq 3$."
    },
    {
      "id": 28,
      "chapter": 1,
      "level": "TH",
      "question": "Giá trị của $a^{2}-2ab+b^{2}$ tại $a=103$ và $b=98$ là:",
      "options": {
        "A": "$25$",
        "B": "$5$",
        "C": "$-25$",
        "D": "$201$"
      },
      "answer": "A",
      "explanation": "Biểu thức bằng $(a-b)^{2}=(103-98)^{2}=25$."
    },
    {
      "id": 29,
      "chapter": 1,
      "level": "TH",
      "question": "Kết quả phân tích $8x^{3}-27$ thành nhân tử là:",
      "options": {
        "A": "$(2x-3)(4x^{2}-6x+9)$",
        "B": "$(2x+3)(4x^{2}-6x+9)$",
        "C": "$(2x-3)(4x^{2}+6x+9)$",
        "D": "$(2x-3)(4x^{2}+9)$"
      },
      "answer": "C",
      "explanation": "Dùng hiệu hai lập phương với hai biểu thức $2x$ và $3$."
    },
    {
      "id": 30,
      "chapter": 2,
      "level": "TH",
      "question": "Với $x\\neq 5$, biểu thức $\\frac{x}{x-5}-1$ rút gọn thành:",
      "options": {
        "A": "$\\frac{x-1}{x-5}$",
        "B": "$\\frac{-5}{x-5}$",
        "C": "$\\frac{5}{x-5}$",
        "D": "$5$"
      },
      "answer": "C",
      "explanation": "Viết $1=\\frac{x-5}{x-5}$ rồi trừ hai tử: $\\frac{x-(x-5)}{x-5}=\\frac{5}{x-5}$."
    },
    {
      "id": 31,
      "chapter": 1,
      "level": "VD",
      "question": "Một tấm bìa hình chữ nhật có hai cạnh dài $2x+3$ cm và $2x-3$ cm. Một tấm bìa hình vuông có cạnh dài $2x-1$ cm. Biết $x>\\frac{3}{2}$. Lấy diện tích tấm bìa hình chữ nhật trừ diện tích tấm bìa hình vuông, kết quả tính theo centimét vuông là:",
      "options": {
        "A": "$4x-8$",
        "B": "$-4x-10$",
        "C": "$4x+10$",
        "D": "$4x-10$"
      },
      "answer": "D",
      "explanation": "Hiệu diện tích là $(4x^{2}-9)-(4x^{2}-4x+1)=4x-10$."
    },
    {
      "id": 32,
      "chapter": 1,
      "level": "VD",
      "question": "Hai mảnh vườn hình chữ nhật và hình vuông có chung một cạnh dài $x-2$ m, với $x>2$. Cạnh còn lại của hình chữ nhật dài $x+4$ m. Diện tích hình chữ nhật lớn hơn diện tích hình vuông $18$ m². Giá trị của $x$ là:",
      "options": {
        "A": "$3$",
        "B": "$5$",
        "C": "$6$",
        "D": "$8$"
      },
      "answer": "B",
      "explanation": "Hiệu diện tích là $(x-2)[(x+4)-(x-2)]=6(x-2)$; cho bằng $18$ được $x=5$."
    },
    {
      "id": 33,
      "chapter": 1,
      "level": "VD",
      "question": "Không cần tìm riêng từng số, hãy tính $x^{3}+y^{3}$ biết $x+y=7$ và $xy=10$.",
      "options": {
        "A": "$203$",
        "B": "$133$",
        "C": "$273$",
        "D": "$313$"
      },
      "answer": "B",
      "explanation": "Từ khai triển lập phương của tổng, $x^{3}+y^{3}=(x+y)^{3}-3xy(x+y)=343-210=133$."
    },
    {
      "id": 34,
      "chapter": 1,
      "level": "VD",
      "question": "Khi khai triển và thu gọn đa thức $(x+y)^{3}-(x-y)^{3}-2y^{3}$, sau đó chia cho đơn thức $6y$, thương thu được là:",
      "options": {
        "A": "$x^{2}+y^{2}$",
        "B": "$x^{2}$",
        "C": "$xy$",
        "D": "$y^{2}$"
      },
      "answer": "B",
      "explanation": "Hai lập phương trừ nhau cho $6x^{2}y+2y^{3}$; trừ $2y^{3}$ rồi chia $6y$ được $x^{2}$."
    },
    {
      "id": 35,
      "chapter": 2,
      "level": "VD",
      "question": "Cho $P=\\frac{x^{2}-9}{x^{2}-x-6}\\cdot \\frac{x^{2}-4}{x^{2}+5x+6}$. Khi rút gọn $P$ thành một phân thức có tử và mẫu không còn nhân tử chung, ở những giá trị nào phân thức rút gọn có nghĩa nhưng $P$ ban đầu không có nghĩa?",
      "options": {
        "A": "$x=-3$ và $x=3$",
        "B": "$x=-2$ và $x=3$",
        "C": "$x=-3$ và $x=-2$",
        "D": "$x=-3$, $x=-2$ và $x=3$"
      },
      "answer": "A",
      "explanation": "Biểu thức gốc loại $-3,-2,3$; phân thức rút gọn $\\frac{x-2}{x+2}$ chỉ có mẫu bằng $0$ tại $-2$."
    },
    {
      "id": 36,
      "chapter": 2,
      "level": "VD",
      "question": "Cho $P=\\left(\\frac{1}{x-1}-\\frac{1}{x+1}\\right):\\frac{x}{x^{2}-1}$. Giá trị của $P$ tại $x=-4$ là:",
      "options": {
        "A": "$-\\frac{1}{2}$",
        "B": "$\\frac{1}{2}$",
        "C": "$-\\frac{1}{8}$",
        "D": "$-2$"
      },
      "answer": "A",
      "explanation": "Hiệu trong ngoặc bằng $\\frac{2}{x^{2}-1}$; chia cho $\\frac{x}{x^{2}-1}$ được $\\frac{2}{x}$, rồi thay $x=-4$."
    },
    {
      "id": 37,
      "chapter": 2,
      "level": "VD",
      "question": "Hai vòi nước chảy riêng thì đầy cùng một bể, lần lượt trong $x-2$ giờ và $x+2$ giờ, với $x>2$. Lưu lượng mỗi vòi không đổi. Khi mở đồng thời hai vòi vào bể rỗng, thời gian đầy bể ít hơn $\\frac{x}{2}$ giờ bao nhiêu giờ?",
      "options": {
        "A": "$\\frac{1}{x}$",
        "B": "$\\frac{4}{x}$",
        "C": "$\\frac{2}{x+2}$",
        "D": "$\\frac{2}{x}$"
      },
      "answer": "D",
      "explanation": "Tổng lưu lượng là $\\frac{2x}{x^{2}-4}$ bể mỗi giờ; lấy $\\frac{x}{2}$ trừ thời gian $\\frac{x^{2}-4}{2x}$ được $\\frac{2}{x}$."
    },
    {
      "id": 38,
      "chapter": 2,
      "level": "VD",
      "question": "Biết $x\\neq 0$ và $x+\\frac{1}{x}=3$. Giá trị của $\\frac{(x^{2}-1)^{2}}{x^{4}+1}$ là:",
      "options": {
        "A": "$\\frac{5}{7}$",
        "B": "$\\frac{7}{9}$",
        "C": "$\\frac{2}{7}$",
        "D": "$\\frac{9}{7}$"
      },
      "answer": "A",
      "explanation": "Bình phương giả thiết được $x^{2}+\\frac{1}{x^{2}}=7$; chia tử và mẫu cho $x^{2}$ để được $\\frac{7-2}{7}$."
    },
    {
      "id": 39,
      "chapter": 1,
      "level": "VD",
      "question": "Tìm $k$ để $(x-2)(x^{2}+kx-3)$ có nhân tử $x^{2}-5x+6$.",
      "options": {
        "A": "$-4$",
        "B": "$2$",
        "C": "$-3$",
        "D": "$-2$"
      },
      "answer": "D",
      "explanation": "Vì $x^{2}-5x+6=(x-2)(x-3)$, cần $9+3k-3=0$; với $k=-2$, tam thức còn lại là $(x-3)(x+1)$."
    },
    {
      "id": 40,
      "chapter": 2,
      "level": "VD",
      "question": "Có bao nhiêu số nguyên dương $x$ để $\\frac{x^{2}+2x-8}{x^{2}-4x+4}$ xác định và nhận giá trị nguyên?",
      "options": {
        "A": "$5$",
        "B": "$4$",
        "C": "$6$",
        "D": "$8$"
      },
      "answer": "A",
      "explanation": "Rút gọn được $1+\\frac{6}{x-2}$ với $x\\neq 2$; xét các ước nguyên của $6$ cho $x=1,3,4,5,8$."
    },
    {
      "id": 41,
      "chapter": 1,
      "level": "VD",
      "question": "Gọi $Q(x)$ là đa thức thỏa mãn $(x^{2}+2x)^{2}-9=(x-1)(x+3)Q(x)$ với mọi $x$. Giá trị của $Q(1)$ là:",
      "options": {
        "A": "$0$",
        "B": "$3$",
        "C": "$6$",
        "D": "$9$"
      },
      "answer": "C",
      "explanation": "Tách hiệu hai bình phương rồi dùng $x^{2}+2x-3=(x-1)(x+3)$, được $Q(x)=x^{2}+2x+3$, nên $Q(1)=6$."
    },
    {
      "id": 42,
      "chapter": 2,
      "level": "VD",
      "question": "Một cửa hàng có hai gói vở cùng giá $120$ nghìn đồng. Gói thứ nhất có $x$ quyển, gói thứ hai có nhiều hơn gói thứ nhất $2$ quyển. Giá trung bình mỗi quyển ở gói thứ hai thấp hơn ở gói thứ nhất $10$ nghìn đồng. Gói thứ nhất có bao nhiêu quyển?",
      "options": {
        "A": "$2$ quyển",
        "B": "$3$ quyển",
        "C": "$4$ quyển",
        "D": "$6$ quyển"
      },
      "answer": "C",
      "explanation": "Từ $\\frac{120}{x}-\\frac{120}{x+2}=10$ suy ra $x(x+2)=24$, tức $(x-4)(x+6)=0$; lấy $x=4$."
    },
    {
      "id": 43,
      "chapter": 1,
      "level": "VD",
      "question": "Với mọi số nguyên lẻ $n$, số dư khi chia $(n+1)^{3}-(n-1)^{3}$ cho $24$ là:",
      "options": {
        "A": "$0$",
        "B": "$2$",
        "C": "$8$",
        "D": "$14$"
      },
      "answer": "C",
      "explanation": "Hiệu bằng $6(n^{2}-1)+8$; vì $n$ lẻ nên $(n-1)(n+1)$ chia hết cho $4$, do đó số dư là $8$."
    },
    {
      "id": 44,
      "chapter": 2,
      "level": "VD",
      "question": "Biết $(x-y)^{2}=16$ và $x^{2}+y^{2}=34$. Giá trị của $\\frac{x^{3}-y^{3}}{x-y}$ là:",
      "options": {
        "A": "$34$",
        "B": "$43$",
        "C": "$25$",
        "D": "$52$"
      },
      "answer": "B",
      "explanation": "Từ $34-2xy=16$ được $xy=9$; thương bằng $x^{2}+xy+y^{2}=43$."
    },
    {
      "id": 45,
      "chapter": 2,
      "level": "VD",
      "question": "Tìm $k$ để biểu thức $\\frac{x^{2}-1}{x^{2}-4x+3}-\\frac{k}{x-3}$ có cùng một giá trị với mọi $x$ thuộc tập xác định.",
      "options": {
        "A": "$1$",
        "B": "$2$",
        "C": "$3$",
        "D": "$4$"
      },
      "answer": "D",
      "explanation": "Với $x\\neq 1,3$, biểu thức bằng $1+\\frac{4-k}{x-3}$; biểu thức không phụ thuộc $x$ khi $k=4$."
    },
    {
      "id": 46,
      "chapter": 2,
      "level": "VDC",
      "question": "Cho $b>a>0$ và $a^{4}+b^{4}=7ab(a^{2}+b^{2})-12a^{2}b^{2}$. Giá trị của $\\frac{a-b}{2a+b}+\\frac{b-a}{a+2b}$ là:",
      "options": {
        "A": "$-\\frac{3}{14}$",
        "B": "$\\frac{1}{5}$",
        "C": "$0$",
        "D": "$-\\frac{1}{5}$"
      },
      "answer": "D",
      "explanation": "Đặt $u=\\frac{a^{2}+b^{2}}{ab}$. Vì $a^{4}+b^{4}=(a^{2}+b^{2})^{2}-2a^{2}b^{2}$, chia hai vế của giả thiết cho $a^{2}b^{2}$ được $u^{2}-2=7u-12$, hay $(u-2)(u-5)=0$. Do $u-2=\\frac{(a-b)^{2}}{ab}>0$ nên $u=5$. Hai mẫu đều dương. Quy đồng được $-\\frac{(a-b)^{2}}{(2a+b)(a+2b)}=-\\frac{a^{2}+b^{2}-2ab}{2(a^{2}+b^{2})+5ab}=-\\frac{u-2}{2u+5}=-\\frac{1}{5}$."
    },
    {
      "id": 47,
      "chapter": 1,
      "level": "VDC",
      "question": "Cho $M(x)=x^{4}-8x^{3}+18x^{2}-8x+3$. Tổng tất cả các số nguyên $m$ để phương trình $M(x)=m$ có đúng bốn nghiệm thực phân biệt là:",
      "options": {
        "A": "$54$",
        "B": "$63$",
        "C": "$52$",
        "D": "$65$"
      },
      "answer": "C",
      "explanation": "Viết $M(x)=(x^{2}-4x)^{2}+2(x^{2}-4x)+3=((x-2)^{2}-3)^{2}+2$. Đặt $u=(x-2)^{2}\\ge 0$, ta được $(u-3)^{2}=m-2$. Mỗi nghiệm $u>0$ cho hai nghiệm $x$ phân biệt, còn $u=0$ chỉ cho một nghiệm $x$. Vì vậy cần và đủ phương trình theo $u$ có hai nghiệm dương phân biệt. Điều này đòi hỏi $m>2$ và nghiệm nhỏ $3-\\sqrt{m-2}>0$, tức $2<m<11$. Các số nguyên cần tìm là $3,4,\\dots ,10$, có tổng $\\frac{(3+10)\\cdot 8}{2}=52$."
    },
    {
      "id": 48,
      "chapter": 2,
      "level": "VDC",
      "question": "Xét biểu thức\n$$P=\\left(\\frac{x+1}{x-2}-\\frac{x-2}{x+1}\\right):\\left(\\frac{2x-1}{x^{2}-x-2}-\\frac{1}{x+1}\\right).$$\nTổng tất cả các giá trị nguyên của $x$ để $P$ xác định và là số nguyên dương bằng:",
      "options": {
        "A": "$-6$",
        "B": "$-8$",
        "C": "$-16$",
        "D": "$8$"
      },
      "answer": "B",
      "explanation": "Điều kiện là $x\\neq -1,2$; quy đồng hai ngoặc rồi chia được $P=6-\\frac{9}{x+1}$. Xét các ước có dấu của $9$, loại $x=2$ và trường hợp $P\\le 0$, còn $x=-10,-4,-2,8$, tổng $-8$."
    },
    {
      "id": 49,
      "chapter": 2,
      "level": "VDC",
      "question": "Cho $F(t)=\\frac{t^{2}+3t+5}{t^{2}+t+1}$. Xét tất cả các cặp số nguyên $(x;y)$ thỏa mãn $x<y$ và $F(x)=F(y)$. Tổng các tích $xy$ của những cặp đó bằng:",
      "options": {
        "A": "$-1$",
        "B": "$15$",
        "C": "$14$",
        "D": "$28$"
      },
      "answer": "C",
      "explanation": "Mẫu $(t+\\frac{1}{2})^{2}+\\frac{3}{4}$ luôn dương; viết $F(t)=1+\\frac{2(t+2)}{t^{2}+t+1}$ rồi nhân chéo, tách $y-x\\neq 0$ để được $(x+2)(y+2)=3$. Hai cặp là $(-5;-3)$ và $(-1;1)$, có tổng tích $14$."
    },
    {
      "id": 50,
      "chapter": 2,
      "level": "VDC",
      "question": "Cho $x,y,z$ là ba số thực đôi một khác nhau, đều khác $0$ và thỏa mãn $x+y+z=0$, $\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}=\\frac{3}{2}$. Tính\n$$T=\\frac{1}{xyz}\\left(\\frac{x^{3}-y^{3}}{z(x-y)}+\\frac{y^{3}-z^{3}}{x(y-z)}+\\frac{z^{3}-x^{3}}{y(z-x)}\\right).$$",
      "options": {
        "A": "$\\frac{9}{4}$",
        "B": "$-\\frac{9}{4}$",
        "C": "$-\\frac{3}{2}$",
        "D": "$-\\frac{3}{4}$"
      },
      "answer": "B",
      "explanation": "Tách hiệu lập phương; do $x+y=-z$, ta có $x^{2}+xy+y^{2}=-(xy+yz+zx)$, tương tự cho hai cặp còn lại. Đưa nhân tử chung ra ngoài và dùng $\\frac{xy+yz+zx}{xyz}=\\frac{1}{x}+\\frac{1}{y}+\\frac{1}{z}$, được $T=-(\\frac{3}{2})^{2}=-\\frac{9}{4}$."
    }
  ]
};
