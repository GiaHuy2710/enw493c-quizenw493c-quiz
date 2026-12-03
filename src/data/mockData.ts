import type { Question, Subject } from '../types/quiz';

const enwQuestions: Question[] = [
  {
    "id": "enw-1",
    "number": 1,
    "type": "single",
    "promptEn": "Which of the following is NOT a very good search term for this topic? Topic: Gun Laws",
    "promptVi": "Which of the following is NOT a very good search term for this topic? Topic: Gun Laws",
    "options": [
      {
        "id": "A",
        "textEn": "gun restrictions",
        "textVi": "gun restrictions"
      },
      {
        "id": "B",
        "textEn": "guns",
        "textVi": "guns"
      },
      {
        "id": "C",
        "textEn": "gun laws in the U.S.",
        "textVi": "gun laws in the U.S."
      },
      {
        "id": "D",
        "textEn": "the right to own a gun",
        "textVi": "the right to own a gun"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "\"guns\" is far too broad and will return millions of unfocused results.",
    "aiExplanationShortVi": "Từ khóa \"guns\" quá rộng, sẽ trả về quá nhiều kết quả không đúng trọng tâm.",
    "aiExplanationDetailEn": "Effective search terms narrow the topic (e.g., \"gun restrictions\", \"gun laws in the U.S.\", \"the right to own a gun\"). A single broad noun like \"guns\" lacks focus on legislation.",
    "aiExplanationDetailVi": "Từ khóa tìm kiếm tốt cần thu hẹp đúng phạm vi chủ đề (\"gun restrictions\", \"gun laws in the U.S.\", \"the right to own a gun\"). Từ \"guns\" đơn lẻ quá chung chung.",
    "pollVotes": {
      "A": 6,
      "B": 121,
      "C": 6,
      "D": 6
    },
    "comments": []
  },
  {
    "id": "enw-2",
    "number": 2,
    "type": "single",
    "promptEn": "Is this phrase appropriate for an academic essay? \"drunk as a skunk.\"",
    "promptVi": "Is this phrase appropriate for an academic essay? \"drunk as a skunk.\"",
    "options": [
      {
        "id": "A",
        "textEn": "No",
        "textVi": "No"
      },
      {
        "id": "B",
        "textEn": "Yes",
        "textVi": "Yes"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "\"Drunk as a skunk\" is an informal idiom/slang and inappropriate for academic writing.",
    "aiExplanationShortVi": "\"Drunk as a skunk\" là thành ngữ/tiếng lóng thông tục, không phù hợp văn phong học thuật.",
    "aiExplanationDetailEn": "Academic essays require formal, objective vocabulary (e.g., \"intoxicated\") rather than colloquial idioms.",
    "aiExplanationDetailVi": "Bài luận học thuật yêu cầu từ vựng trang trọng, khách quan, tránh thành ngữ dân dã hoặc tiếng lóng.",
    "pollVotes": {
      "A": 122,
      "B": 7
    },
    "comments": []
  },
  {
    "id": "enw-3",
    "number": 3,
    "type": "single",
    "promptEn": "What is the first thing to do after you receive a research paper assignment?",
    "promptVi": "What is the first thing to do after you receive a research paper assignment?",
    "options": [
      {
        "id": "A",
        "textEn": "Think of a research question.",
        "textVi": "Think of a research question."
      },
      {
        "id": "B",
        "textEn": "Make an outline.",
        "textVi": "Make an outline."
      },
      {
        "id": "C",
        "textEn": "Write the thesis statement.",
        "textVi": "Write the thesis statement."
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "You must first formulate a research question before outlining or drafting a thesis.",
    "aiExplanationShortVi": "Bước đầu tiên là xác định câu hỏi nghiên cứu trước khi lập dàn ý hay viết luận điểm.",
    "aiExplanationDetailEn": "A clear research question guides your literature search and eventually leads to an arguable thesis statement and outline.",
    "aiExplanationDetailVi": "Câu hỏi nghiên cứu định hướng việc tìm tài liệu, sau đó mới hình thành được câu luận điểm (thesis statement) và dàn ý.",
    "pollVotes": {
      "A": 123,
      "B": 8,
      "C": 8
    },
    "comments": []
  },
  {
    "id": "enw-4",
    "number": 4,
    "type": "single",
    "promptEn": "Is this word appropriate for an academic essay? \"increase\"",
    "promptVi": "Is this word appropriate for an academic essay? \"increase\"",
    "options": [
      {
        "id": "A",
        "textEn": "Yes",
        "textVi": "Yes"
      },
      {
        "id": "B",
        "textEn": "No",
        "textVi": "No"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "\"Increase\" is a standard, neutral academic word appropriate for formal essays.",
    "aiExplanationShortVi": "\"Increase\" là từ vựng trung tính, chuẩn mực, hoàn toàn phù hợp trong văn viết học thuật.",
    "aiExplanationDetailEn": "Words like \"increase\" are precise, formal, and widely used in academic and scientific writing.",
    "aiExplanationDetailVi": "Từ \"increase\" mang tính chính xác, trang trọng và thường xuyên được sử dụng trong bài nghiên cứu.",
    "pollVotes": {
      "A": 124,
      "B": 9
    },
    "comments": []
  },
  {
    "id": "enw-5",
    "number": 5,
    "type": "single",
    "promptEn": "What is an annotated bibliography?",
    "promptVi": "What is an annotated bibliography?",
    "options": [
      {
        "id": "A",
        "textEn": "It is a list of articles related to your topic, and it summarizes and evaluates these.",
        "textVi": "It is a list of articles related to your topic, and it summarizes and evaluates these."
      },
      {
        "id": "B",
        "textEn": "It is a list of articles that you plan to read for your research.",
        "textVi": "It is a list of articles that you plan to read for your research."
      },
      {
        "id": "C",
        "textEn": "It is a list of articles by one author who is an expert on your topic.",
        "textVi": "It is a list of articles by one author who is an expert on your topic."
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "An annotated bibliography lists sources along with a summary and evaluation of each.",
    "aiExplanationShortVi": "Annotated bibliography là danh sách tài liệu kèm phần tóm tắt và đánh giá từng nguồn.",
    "aiExplanationDetailEn": "Each entry includes the full citation followed by a brief annotation summarizing the main argument and assessing its credibility and relevance.",
    "aiExplanationDetailVi": "Mỗi mục gồm trích dẫn đầy đủ và đoạn chú giải tóm tắt nội dung chính cũng như đánh giá độ tin cậy, mức độ liên quan của nguồn.",
    "pollVotes": {
      "A": 125,
      "B": 10,
      "C": 10
    },
    "comments": []
  },
  {
    "id": "enw-6",
    "number": 6,
    "type": "single",
    "promptEn": "All of the following are questions to ask when determining the reliability of a source EXCEPT which one?",
    "promptVi": "All of the following are questions to ask when determining the reliability of a source EXCEPT which one?",
    "options": [
      {
        "id": "A",
        "textEn": "Who wrote the source?",
        "textVi": "Who wrote the source?"
      },
      {
        "id": "B",
        "textEn": "What is the date of the source?",
        "textVi": "What is the date of the source?"
      },
      {
        "id": "C",
        "textEn": "What is the purpose of the source?",
        "textVi": "What is the purpose of the source?"
      },
      {
        "id": "D",
        "textEn": "How long is the source?",
        "textVi": "How long is the source?"
      },
      {
        "id": "E",
        "textEn": "Is the source biased?",
        "textVi": "Is the source biased?"
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "The length of a source does not determine its reliability or academic credibility.",
    "aiExplanationShortVi": "Độ dài của tài liệu không quyết định độ tin cậy của nguồn thông tin.",
    "aiExplanationDetailEn": "To evaluate reliability (e.g., CRAAP), check authorship, publication date, purpose, and potential bias—not how long the text is.",
    "aiExplanationDetailVi": "Khi đánh giá nguồn tin, cần xem tác giả, ngày xuất bản, mục đích và thiên kiến—không phải độ dài bài viết.",
    "pollVotes": {
      "A": 11,
      "B": 11,
      "C": 11,
      "D": 126,
      "E": 11
    },
    "comments": []
  },
  {
    "id": "enw-7",
    "number": 7,
    "type": "single",
    "promptEn": "Which of the following is the most academic kind of source?",
    "promptVi": "Which of the following is the most academic kind of source?",
    "options": [
      {
        "id": "A",
        "textEn": "popular sources",
        "textVi": "popular sources"
      },
      {
        "id": "B",
        "textEn": "news sources",
        "textVi": "news sources"
      },
      {
        "id": "C",
        "textEn": "library databases",
        "textVi": "library databases"
      }
    ],
    "correctIds": [
      "C"
    ],
    "aiSuggestedIds": [
      "C"
    ],
    "aiExplanationShortEn": "Library databases provide peer-reviewed scholarly journals and academic books.",
    "aiExplanationShortVi": "Cơ sở dữ liệu thư viện (library databases) cung cấp bài báo khoa học được bình duyệt và tài liệu học thuật đáng tin cậy nhất.",
    "aiExplanationDetailEn": "Unlike popular magazines or general news sites, library databases index peer-reviewed research vetted by domain experts.",
    "aiExplanationDetailVi": "Khác với báo chí thông thường hay nguồn đại chúng, cơ sở dữ liệu thư viện tập hợp các nghiên cứu đã qua bình duyệt chuyên môn.",
    "pollVotes": {
      "A": 12,
      "B": 12,
      "C": 127
    },
    "comments": []
  },
  {
    "id": "enw-8",
    "number": 8,
    "type": "single",
    "promptEn": "Response rates can be increased through the adoption of",
    "promptVi": "Response rates can be increased through the adoption of",
    "options": [
      {
        "id": "A",
        "textEn": "Questionnaires",
        "textVi": "Questionnaires"
      },
      {
        "id": "B",
        "textEn": "Incentives",
        "textVi": "Incentives"
      },
      {
        "id": "C",
        "textEn": "Promises",
        "textVi": "Promises"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "Incentives motivate participants to complete and return questionnaires.",
    "aiExplanationShortVi": "Các phần thưởng/khích lệ (incentives) giúp tăng tỷ lệ phản hồi của người tham gia khảo sát.",
    "aiExplanationDetailEn": "Offering small monetary or non-monetary incentives is a proven survey technique to boost participation and reduce non-response.",
    "aiExplanationDetailVi": "Việc đưa ra khích lệ phù hợp giúp người được hỏi có động lực hoàn thành bảng khảo sát, giảm sai số không phản hồi.",
    "pollVotes": {
      "A": 13,
      "B": 128,
      "C": 13
    },
    "comments": []
  },
  {
    "id": "enw-9",
    "number": 9,
    "type": "single",
    "promptEn": "Qualitative research is popular in market research due to the fact that there is no better way to understand the in-depth motivations and feelings of consumers.",
    "promptVi": "Qualitative research is popular in market research due to the fact that there is no better way to understand the in-depth motivations and feelings of consumers.",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "True — qualitative research excels at exploring deep consumer motivations and feelings.",
    "aiExplanationShortVi": "Đúng (True) — nghiên cứu định tính hiệu quả nhất để khám phá sâu động cơ, cảm xúc và thái độ của người tiêu dùng.",
    "aiExplanationDetailEn": "Methods like interviews and focus groups uncover the \"why\" behind consumer behavior, which numbers alone cannot capture.",
    "aiExplanationDetailVi": "Phỏng vấn sâu hay thảo luận nhóm giúp hiểu nguyên nhân và cảm xúc ẩn sau hành vi mua hàng.",
    "pollVotes": {
      "A": 129,
      "B": 14
    },
    "comments": []
  },
  {
    "id": "enw-10",
    "number": 10,
    "type": "single",
    "promptEn": "Survey approaches are based upon the design and development of well questionnaires. Key informants may be asked several questions with respect to their intentions, motivations, attitudes, demographic and lifestyle characteristics among others. The questions may be asked verbally in writing or through a remote device (e.g., laptop) and the responses may be collected through these ways.",
    "promptVi": "Survey approaches are based upon the design and development of well questionnaires. Key informants may be asked several questions with respect to their intentions, motivations, attitudes, demographic and lifestyle characteristics among others. The questions may be asked verbally in writing or through a remote device (e.g., laptop) and the responses may be collected through these ways.",
    "options": [
      {
        "id": "A",
        "textEn": "Standardised",
        "textVi": "Standardised"
      },
      {
        "id": "B",
        "textEn": "Structured",
        "textVi": "Structured"
      },
      {
        "id": "C",
        "textEn": "Arranged",
        "textVi": "Arranged"
      },
      {
        "id": "D",
        "textEn": "Directed",
        "textVi": "Directed"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Survey approaches rely on well-designed standardised questionnaires.",
    "aiExplanationShortVi": "Phương pháp khảo sát dựa trên bảng câu hỏi được chuẩn hóa (standardised) để thu thập dữ liệu đồng nhất.",
    "aiExplanationDetailEn": "Standardised questionnaires ensure every respondent is asked the same questions in the same way, enabling reliable comparison.",
    "aiExplanationDetailVi": "Bảng câu hỏi chuẩn hóa giúp mọi người tham gia trả lời cùng một bộ câu hỏi theo cùng cách thức, dễ tổng hợp và so sánh.",
    "pollVotes": {
      "A": 130,
      "B": 15,
      "C": 15,
      "D": 15
    },
    "comments": []
  },
  {
    "id": "enw-11",
    "number": 11,
    "type": "single",
    "promptEn": "focus on electronic devices which automatically record behavior and are supplemented by a diary. Such data are used for creating media programs on air time and developing viewer profiles.",
    "promptVi": "focus on electronic devices which automatically record behavior and are supplemented by a diary. Such data are used for creating media programs on air time and developing viewer profiles.",
    "options": [
      {
        "id": "A",
        "textEn": "Diary media panels",
        "textVi": "Diary media panels"
      },
      {
        "id": "B",
        "textEn": "Focus groups",
        "textVi": "Focus groups"
      },
      {
        "id": "C",
        "textEn": "Interviews",
        "textVi": "Interviews"
      },
      {
        "id": "D",
        "textEn": "Discussions",
        "textVi": "Discussions"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Diary media panels combine automatic electronic recording with participant diaries.",
    "aiExplanationShortVi": "Diary media panels kết hợp thiết bị điện tử tự động ghi nhận hành vi cùng nhật ký người tham gia.",
    "aiExplanationDetailEn": "Media panels track viewing/listening habits electronically and supplement them with diaries to build audience profiles.",
    "aiExplanationDetailVi": "Dữ liệu này dùng để đánh giá khung giờ phát sóng và xây dựng hồ sơ khán giả.",
    "pollVotes": {
      "A": 131,
      "B": 16,
      "C": 16,
      "D": 16
    },
    "comments": []
  },
  {
    "id": "enw-12",
    "number": 12,
    "type": "single",
    "promptEn": "refer to organizations which gather and sell pools of data and information which are developed to address information requirements and needs.",
    "promptVi": "refer to organizations which gather and sell pools of data and information which are developed to address information requirements and needs.",
    "options": [
      {
        "id": "A",
        "textEn": "Data",
        "textVi": "Data"
      },
      {
        "id": "B",
        "textEn": "Texts",
        "textVi": "Texts"
      },
      {
        "id": "C",
        "textEn": "Syndicated sources",
        "textVi": "Syndicated sources"
      },
      {
        "id": "D",
        "textEn": "Analyses",
        "textVi": "Analyses"
      }
    ],
    "correctIds": [
      "C"
    ],
    "aiSuggestedIds": [
      "C"
    ],
    "aiExplanationShortEn": "Syndicated sources collect and sell standardized market data to multiple clients.",
    "aiExplanationShortVi": "Syndicated sources (nguồn dữ liệu hợp tác/bán sẵn) thu thập và bán dữ liệu thị trường cho nhiều tổ chức.",
    "aiExplanationDetailEn": "Instead of a single company commissioning custom research, syndicated firms gather general industry data and sell access to many subscribers.",
    "aiExplanationDetailVi": "Các tổ chức này thu thập dữ liệu chung về thị trường và cung cấp cho nhiều doanh nghiệp có nhu cầu.",
    "pollVotes": {
      "A": 5,
      "B": 5,
      "C": 132,
      "D": 5
    },
    "comments": []
  },
  {
    "id": "enw-13",
    "number": 13,
    "type": "single",
    "promptEn": "scale is a figurative labeling scheme in which numbers serve as labels or tags in order to identify and classify objects.",
    "promptVi": "scale is a figurative labeling scheme in which numbers serve as labels or tags in order to identify and classify objects.",
    "options": [
      {
        "id": "A",
        "textEn": "Nominal",
        "textVi": "Nominal"
      },
      {
        "id": "B",
        "textEn": "Ordinal",
        "textVi": "Ordinal"
      },
      {
        "id": "C",
        "textEn": "Ratio",
        "textVi": "Ratio"
      },
      {
        "id": "D",
        "textEn": "Interval",
        "textVi": "Interval"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "A nominal scale uses numbers purely as labels or tags to classify objects.",
    "aiExplanationShortVi": "Thang đo danh nghĩa (Nominal) dùng số làm nhãn phân loại đối tượng, không mang giá trị thứ tự hay độ lớn.",
    "aiExplanationDetailEn": "Examples of nominal scales include gender codes (1 = Male, 2 = Female) or jersey numbers; arithmetic operations are meaningless.",
    "aiExplanationDetailVi": "Ví dụ mã giới tính hay số áo cầu thủ; các con số chỉ để định danh và phân nhóm.",
    "pollVotes": {
      "A": 133,
      "B": 6,
      "C": 6,
      "D": 6
    },
    "comments": []
  },
  {
    "id": "enw-14",
    "number": 14,
    "type": "single",
    "promptEn": "In a survey questionnaire, the vast majority of questions are select the answer from a prearranged set of responses.",
    "promptVi": "In a survey questionnaire, the vast majority of questions are select the answer from a prearranged set of responses.",
    "options": [
      {
        "id": "A",
        "textEn": "Fixed",
        "textVi": "Fixed"
      },
      {
        "id": "B",
        "textEn": "Obscure",
        "textVi": "Obscure"
      },
      {
        "id": "C",
        "textEn": "Easy",
        "textVi": "Easy"
      },
      {
        "id": "D",
        "textEn": "Obvious",
        "textVi": "Obvious"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Fixed-alternative (closed-ended) questions let respondents pick from prearranged choices.",
    "aiExplanationShortVi": "Câu hỏi cố định lựa chọn (Fixed) cho phép người trả lời chọn từ danh sách phương án có sẵn.",
    "aiExplanationDetailEn": "Fixed-response questions simplify coding and statistical analysis in large-scale surveys.",
    "aiExplanationDetailVi": "Dạng câu hỏi đóng này giúp việc mã hóa và phân tích thống kê dữ liệu khảo sát nhanh chóng, chính xác.",
    "pollVotes": {
      "A": 134,
      "B": 7,
      "C": 7,
      "D": 7
    },
    "comments": []
  },
  {
    "id": "enw-15",
    "number": 15,
    "type": "single",
    "promptEn": "Gathered market research data should be integrated with other research data coming from both and external sources to make the most of their use and to make more confident strategic decision-making.",
    "promptVi": "Gathered market research data should be integrated with other research data coming from both and external sources to make the most of their use and to make more confident strategic decision-making.",
    "options": [
      {
        "id": "A",
        "textEn": "Internal",
        "textVi": "Internal"
      },
      {
        "id": "B",
        "textEn": "External",
        "textVi": "External"
      },
      {
        "id": "C",
        "textEn": "Mixed",
        "textVi": "Mixed"
      },
      {
        "id": "D",
        "textEn": "Experimental",
        "textVi": "Experimental"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Market research should integrate both internal and external data sources.",
    "aiExplanationShortVi": "Dữ liệu nghiên cứu thị trường cần được kết hợp từ cả nguồn nội bộ (internal) và nguồn bên ngoài (external).",
    "aiExplanationDetailEn": "Combining internal company records (sales, CRM) with external market research yields stronger strategic decisions.",
    "aiExplanationDetailVi": "Kết hợp dữ liệu nội bộ doanh nghiệp với dữ liệu thị trường bên ngoài giúp ra quyết định chiến lược tự tin hơn.",
    "pollVotes": {
      "A": 135,
      "B": 8,
      "C": 8,
      "D": 8
    },
    "comments": []
  },
  {
    "id": "enw-16",
    "number": 16,
    "type": "single",
    "promptEn": "scale is a scale where the numbers used to rank objects, such as numerically equal distances on the scale, demonstrate equal distances in the attribute being measured.",
    "promptVi": "scale is a scale where the numbers used to rank objects, such as numerically equal distances on the scale, demonstrate equal distances in the attribute being measured.",
    "options": [
      {
        "id": "A",
        "textEn": "Interval",
        "textVi": "Interval"
      },
      {
        "id": "B",
        "textEn": "Nominal",
        "textVi": "Nominal"
      },
      {
        "id": "C",
        "textEn": "Ordinal",
        "textVi": "Ordinal"
      },
      {
        "id": "D",
        "textEn": "Ratio",
        "textVi": "Ratio"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "An interval scale has equal numerical distances between points (without a true zero).",
    "aiExplanationShortVi": "Thang đo khoảng (Interval) có khoảng cách bằng nhau giữa các giá trị đo lường (nhưng không có điểm 0 tuyệt đối).",
    "aiExplanationDetailEn": "Examples include Celsius temperature or Likert-type attitude scales where intervals are treated as equal.",
    "aiExplanationDetailVi": "Ví dụ thang nhiệt độ C hoặc thang đánh giá mức độ hài lòng với khoảng cách đều nhau.",
    "pollVotes": {
      "A": 136,
      "B": 9,
      "C": 9,
      "D": 9
    },
    "comments": []
  },
  {
    "id": "enw-17",
    "number": 17,
    "type": "single",
    "promptEn": "The combination of survey data and databases helps the organization identify the nature and scope of different customer segments, understand the nature of the factors that influence the needs of customer groups, and reflect on best practices regarding target market decisions.",
    "promptVi": "The combination of survey data and databases helps the organization identify the nature and scope of different customer segments, understand the nature of the factors that influence the needs of customer groups, and reflect on best practices regarding target market decisions.",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "True — integrating survey data with databases clarifies customer segments and needs.",
    "aiExplanationShortVi": "Đúng (True) — kết hợp dữ liệu khảo sát và cơ sở dữ liệu giúp nhận diện rõ phân khúc và nhu cầu khách hàng.",
    "aiExplanationDetailEn": "Linking attitudinal survey data with behavioral database records supports better target-market decisions.",
    "aiExplanationDetailVi": "Việc liên kết dữ liệu thái độ từ khảo sát với dữ liệu hành vi trong CSDL hỗ trợ phân khúc và chọn thị trường mục tiêu.",
    "pollVotes": {
      "A": 137,
      "B": 10
    },
    "comments": []
  },
  {
    "id": "enw-18",
    "number": 18,
    "type": "single",
    "promptEn": "The individual one-to-one interaction offers the interviewee the opportunity to be the focus of attention and to feel that their feelings and point of view are important and they are really important for the research project.",
    "promptVi": "The individual one-to-one interaction offers the interviewee the opportunity to be the focus of attention and to feel that their feelings and point of view are important and they are really important for the research project.",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "True — one-to-one interviews make the interviewee the center of attention.",
    "aiExplanationShortVi": "Đúng (True) — phỏng vấn trực tiếp 1-1 giúp người được hỏi cảm thấy quan điểm và cảm xúc của họ được coi trọng.",
    "aiExplanationDetailEn": "Because there is no group pressure, interviewees feel valued and share deeper, more honest insights.",
    "aiExplanationDetailVi": "Không bị chi phối bởi nhóm, người tham gia chia sẻ cởi mở và sâu sắc hơn.",
    "pollVotes": {
      "A": 138,
      "B": 11
    },
    "comments": []
  },
  {
    "id": "enw-19",
    "number": 19,
    "type": "single",
    "promptEn": "Mail diary panels refer to information that comes from households, and such information is offered for an extended period of time. In this vein, the key informants are required to record behavior as it takes place.",
    "promptVi": "Mail diary panels refer to information that comes from households, and such information is offered for an extended period of time. In this vein, the key informants are required to record behavior as it takes place.",
    "options": [
      {
        "id": "A",
        "textEn": "Syndicated services",
        "textVi": "Syndicated services"
      },
      {
        "id": "B",
        "textEn": "Mail diary panels",
        "textVi": "Mail diary panels"
      },
      {
        "id": "C",
        "textEn": "Industrial services",
        "textVi": "Industrial services"
      },
      {
        "id": "D",
        "textEn": "Audit services",
        "textVi": "Audit services"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "Mail diary panels collect longitudinal household behavior recorded over time.",
    "aiExplanationShortVi": "Mail diary panels thu thập thông tin hành vi hộ gia đình được ghi chép liên tục trong thời gian dài.",
    "aiExplanationDetailEn": "Panel members record purchases or media consumption as they occur and mail/submit the diaries periodically.",
    "aiExplanationDetailVi": "Các hộ gia đình ghi lại hành vi ngay khi diễn ra trong suốt giai đoạn nghiên cứu.",
    "pollVotes": {
      "A": 12,
      "B": 139,
      "C": 12,
      "D": 12
    },
    "comments": []
  },
  {
    "id": "enw-20",
    "number": 20,
    "type": "single",
    "promptEn": "The scale consists of a number of statements that communicate a favorable or unfavorable attitude toward the concept under investigation.",
    "promptVi": "The scale consists of a number of statements that communicate a favorable or unfavorable attitude toward the concept under investigation.",
    "options": [
      {
        "id": "A",
        "textEn": "Stapel",
        "textVi": "Stapel"
      },
      {
        "id": "B",
        "textEn": "Semantic differential",
        "textVi": "Semantic differential"
      },
      {
        "id": "C",
        "textEn": "Ordinal",
        "textVi": "Ordinal"
      },
      {
        "id": "D",
        "textEn": "Likert",
        "textVi": "Likert"
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "A Likert scale uses statements expressing favorable or unfavorable attitudes.",
    "aiExplanationShortVi": "Thang đo Likert gồm các phát biểu thể hiện thái độ ủng hộ hoặc phản đối đối tượng nghiên cứu.",
    "aiExplanationDetailEn": "Respondents typically rate their agreement from Strongly Disagree (1) to Strongly Agree (5).",
    "aiExplanationDetailVi": "Người trả lời thường chọn mức độ đồng ý từ Hoàn toàn không đồng ý đến Hoàn toàn đồng ý.",
    "pollVotes": {
      "A": 13,
      "B": 13,
      "C": 13,
      "D": 140
    },
    "comments": []
  },
  {
    "id": "enw-21",
    "number": 21,
    "type": "single",
    "promptEn": "The research can be classified as is known to the respondents. or",
    "promptVi": "The research can be classified as is known to the respondents. or",
    "options": [
      {
        "id": "A",
        "textEn": "Fixed or changing",
        "textVi": "Fixed or changing"
      },
      {
        "id": "B",
        "textEn": "Standardised or random",
        "textVi": "Standardised or random"
      },
      {
        "id": "C",
        "textEn": "Structured or unstructured",
        "textVi": "Structured or unstructured"
      },
      {
        "id": "D",
        "textEn": "Direct or indirect",
        "textVi": "Direct or indirect"
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "Research is classified as direct or indirect based on whether its purpose is disclosed.",
    "aiExplanationShortVi": "Nghiên cứu được phân loại là trực tiếp (Direct) hay gián tiếp (Indirect) tùy vào việc mục đích có được tiết lộ cho người trả lời hay không.",
    "aiExplanationDetailEn": "In direct research, respondents know the study purpose; in indirect (e.g., projective) research, the true purpose is disguised.",
    "aiExplanationDetailVi": "Nghiên cứu trực tiếp công khai mục đích; nghiên cứu gián tiếp ẩn mục đích thực để tránh câu trả lời gượng ép.",
    "pollVotes": {
      "A": 14,
      "B": 14,
      "C": 14,
      "D": 141
    },
    "comments": []
  },
  {
    "id": "enw-22",
    "number": 22,
    "type": "single",
    "promptEn": "Which of the following statements about the distinction between basic and applied research are acceptable?",
    "promptVi": "Which of the following statements about the distinction between basic and applied research are acceptable?",
    "options": [
      {
        "id": "A",
        "textEn": "The spectrum between basic and applied research is continuous, and a researcher may engage in both kinds of",
        "textVi": "The spectrum between basic and applied research is continuous, and a researcher may engage in both kinds of"
      },
      {
        "id": "B",
        "textEn": "research during his/her work.",
        "textVi": "research during his/her work."
      },
      {
        "id": "C",
        "textEn": "Applied research is a less valuable (and prestigious) kind of research than basic research.",
        "textVi": "Applied research is a less valuable (and prestigious) kind of research than basic research."
      },
      {
        "id": "D",
        "textEn": "Basic research inevitably leads to discoveries that can then be transformed by applied research into practical",
        "textVi": "Basic research inevitably leads to discoveries that can then be transformed by applied research into practical"
      },
      {
        "id": "E",
        "textEn": "industrial innovations.",
        "textVi": "industrial innovations."
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Basic and applied research form a continuum rather than a strict dichotomy.",
    "aiExplanationShortVi": "Nghiên cứu cơ bản và nghiên cứu ứng dụng nằm trên một dải liên tục (spectrum), không tách rời tuyệt đối.",
    "aiExplanationDetailEn": "Basic research expands fundamental knowledge, while applied research solves practical problems; many studies combine both.",
    "aiExplanationDetailVi": "Nghiên cứu cơ bản tạo nền tảng tri thức, nghiên cứu ứng dụng giải quyết bài toán thực tiễn và thường bổ trợ lẫn nhau.",
    "pollVotes": {
      "A": 142,
      "B": 15,
      "C": 15,
      "D": 15,
      "E": 15
    },
    "comments": []
  },
  {
    "id": "enw-23",
    "number": 23,
    "type": "single",
    "promptEn": "Among the following statements, which properly describes the scientific method, originated in the 17th century by scientists like Galileo, Newton, and others.",
    "promptVi": "Among the following statements, which properly describes the scientific method, originated in the 17th century by scientists like Galileo, Newton, and others.",
    "options": [
      {
        "id": "A",
        "textEn": "The method requires explaining the natural phenomenon under study avoiding the use of mathematics.",
        "textVi": "The method requires explaining the natural phenomenon under study avoiding the use of mathematics."
      },
      {
        "id": "B",
        "textEn": "The method consists of observing a natural phenomenon under study, postulating a theory that explains it,",
        "textVi": "The method consists of observing a natural phenomenon under study, postulating a theory that explains it,"
      },
      {
        "id": "C",
        "textEn": "and devising carefully chosen experiments to confirm or disprove the theory.",
        "textVi": "and devising carefully chosen experiments to confirm or disprove the theory."
      },
      {
        "id": "D",
        "textEn": "The method is based on validation of a theory by randomly generated experiments.",
        "textVi": "The method is based on validation of a theory by randomly generated experiments."
      },
      {
        "id": "E",
        "textEn": "The method is purely theoretical, and does not require any experiments.",
        "textVi": "The method is purely theoretical, and does not require any experiments."
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "The scientific method observes phenomena, formulates a theory, and tests it via experiments.",
    "aiExplanationShortVi": "Phương pháp khoa học gồm quan sát hiện tượng, đề xuất giả thuyết/lý thuyết và thiết kế thí nghiệm kiểm chứng.",
    "aiExplanationDetailEn": "Experiments can confirm or falsify a theory, but never prove it as an absolute, indisputable truth forever.",
    "aiExplanationDetailVi": "Thí nghiệm giúp xác nhận hoặc bác bỏ lý thuyết, không khẳng định lý thuyết là chân lý bất biến.",
    "pollVotes": {
      "A": 16,
      "B": 143,
      "C": 16,
      "D": 16,
      "E": 16
    },
    "comments": []
  },
  {
    "id": "enw-24",
    "number": 24,
    "type": "multi",
    "promptEn": "Consider an algorithm that is supposed to find all possible occurrences in a text of person's names. (select 02 correct answers)",
    "promptVi": "Consider an algorithm that is supposed to find all possible occurrences in a text of person's names. (select 02 correct answers)",
    "options": [
      {
        "id": "A",
        "textEn": "The algorithm finds a name that is not a person's name. This is a false negative.",
        "textVi": "The algorithm finds a name that is not a person's name. This is a false negative."
      },
      {
        "id": "B",
        "textEn": "The algorithm does not find the occurrence of certain person's names. This is a false positive.",
        "textVi": "The algorithm does not find the occurrence of certain person's names. This is a false positive."
      },
      {
        "id": "C",
        "textEn": "The algorithm may both find a name that is not a person's name and may fail to find the occurrence of certain",
        "textVi": "The algorithm may both find a name that is not a person's name and may fail to find the occurrence of certain"
      },
      {
        "id": "D",
        "textEn": "person's names. In this case the algorithm is simply an unacceptable approximation.",
        "textVi": "person's names. In this case the algorithm is simply an unacceptable approximation."
      },
      {
        "id": "E",
        "textEn": "The algorithm may find a name that is not a person's name",
        "textVi": "The algorithm may find a name that is not a person's name"
      }
    ],
    "correctIds": [
      "D",
      "E"
    ],
    "aiSuggestedIds": [
      "D",
      "E"
    ],
    "aiExplanationShortEn": "False positives (D) and false negatives (E) define the two types of approximation errors.",
    "aiExplanationShortVi": "Dương tính giả (tìm nhầm từ không phải tên người - D) và âm tính giả (bỏ sót tên người - E) là hai dạng sai số.",
    "aiExplanationDetailEn": "Finding a non-name is a false positive (reduces precision), while missing an actual name is a false negative (reduces recall).",
    "aiExplanationDetailVi": "Nhận nhầm là false positive (giảm precision), bỏ sót là false negative (giảm recall).",
    "pollVotes": {
      "A": 5,
      "B": 5,
      "C": 5,
      "D": 144,
      "E": 144
    },
    "comments": []
  },
  {
    "id": "enw-25",
    "number": 25,
    "type": "single",
    "promptEn": "What is a null hypothesis? Tick the correct answer.",
    "promptVi": "What is a null hypothesis? Tick the correct answer.",
    "options": [
      {
        "id": "A",
        "textEn": "An obviously wrong hypothesis that does not explain a certain phenomenon.",
        "textVi": "An obviously wrong hypothesis that does not explain a certain phenomenon."
      },
      {
        "id": "B",
        "textEn": "Hypothesis made by an inexperienced scientist.",
        "textVi": "Hypothesis made by an inexperienced scientist."
      },
      {
        "id": "C",
        "textEn": "No hypothesis made.",
        "textVi": "No hypothesis made."
      },
      {
        "id": "D",
        "textEn": "Hypothesis that further experiments disprove.",
        "textVi": "Hypothesis that further experiments disprove."
      },
      {
        "id": "E",
        "textEn": "Hypothesis framed in a negative form, which researchers tr",
        "textVi": "Hypothesis framed in a negative form, which researchers tr"
      }
    ],
    "correctIds": [
      "E"
    ],
    "aiSuggestedIds": [
      "E"
    ],
    "aiExplanationShortEn": "A null hypothesis (H0) is framed in a negative form that researchers attempt to reject/disprove.",
    "aiExplanationShortVi": "Giả thuyết không (null hypothesis - H0) được phát biểu ở dạng phủ định (không có sự khác biệt/tác động) để kiểm định bác bỏ.",
    "aiExplanationDetailEn": "Statistical testing evaluates whether sample evidence is strong enough to reject H0 in favor of the alternative hypothesis.",
    "aiExplanationDetailVi": "Kiểm định thống kê xem xét dữ liệu có đủ bằng chứng để bác bỏ H0 hay không.",
    "pollVotes": {
      "A": 6,
      "B": 6,
      "C": 6,
      "D": 6,
      "E": 120
    },
    "comments": []
  },
  {
    "id": "enw-26",
    "number": 26,
    "type": "single",
    "promptEn": "You are asked to review a survey paper. In which of the following dimensions you are not expecting the paper to be particularly strong? select one.",
    "promptVi": "You are asked to review a survey paper. In which of the following dimensions you are not expecting the paper to be particularly strong? select one.",
    "options": [
      {
        "id": "A",
        "textEn": "Originality",
        "textVi": "Originality"
      },
      {
        "id": "B",
        "textEn": "Significance",
        "textVi": "Significance"
      },
      {
        "id": "C",
        "textEn": "Rigor in tha",
        "textVi": "Rigor in tha"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "A survey paper synthesizes existing work, so high originality of new results is not expected.",
    "aiExplanationShortVi": "Bài báo tổng quan (survey paper) tổng hợp các nghiên cứu đã có nên không đòi hỏi cao về tính mới của kết quả gốc (Originality).",
    "aiExplanationDetailEn": "Survey papers are evaluated primarily on thoroughness, clarity, rigor of taxonomy, and significance to the community.",
    "aiExplanationDetailVi": "Bài survey được đánh giá cao ở tính hệ thống, độ chặt chẽ (rigor) và ý nghĩa tổng hợp (significance).",
    "pollVotes": {
      "A": 121,
      "B": 7,
      "C": 7
    },
    "comments": []
  },
  {
    "id": "enw-27",
    "number": 27,
    "type": "multi",
    "promptEn": "Which of the following statements correctly describe soundness and completeness of a theory? (choose two answers)",
    "promptVi": "Which of the following statements correctly describe soundness and completeness of a theory? (choose two answers)",
    "options": [
      {
        "id": "A",
        "textEn": "Ideally, a theory should be both sound and complete.",
        "textVi": "Ideally, a theory should be both sound and complete."
      },
      {
        "id": "B",
        "textEn": "A theory for a given phenomenon is complete if all its predictions are possible manifestations of the",
        "textVi": "A theory for a given phenomenon is complete if all its predictions are possible manifestations of the"
      },
      {
        "id": "C",
        "textEn": "phenomenon.",
        "textVi": "phenomenon."
      },
      {
        "id": "D",
        "textEn": "A theory for a given phenomenon is sound if all its predictions are possible manifestations of the",
        "textVi": "A theory for a given phenomenon is sound if all its predictions are possible manifestations of the"
      },
      {
        "id": "E",
        "textEn": "phenomenon.",
        "textVi": "phenomenon."
      }
    ],
    "correctIds": [
      "A",
      "E"
    ],
    "aiSuggestedIds": [
      "A",
      "E"
    ],
    "aiExplanationShortEn": "A theory should ideally be both sound and complete; soundness means all predictions are valid.",
    "aiExplanationShortVi": "Lý thuyết lý tưởng cần vừa đúng đắn (sound) vừa đầy đủ (complete); complete nghĩa là dự đoán được mọi biểu hiện có thể xảy ra.",
    "aiExplanationDetailEn": "Soundness = every prediction is a possible manifestation; Completeness = every possible manifestation is predicted.",
    "aiExplanationDetailVi": "Soundness: mọi dự đoán đều hợp lệ; Completeness: bao quát hết mọi hiện tượng có thể xảy ra.",
    "pollVotes": {
      "A": 122,
      "B": 8,
      "C": 8,
      "D": 8,
      "E": 122
    },
    "comments": []
  },
  {
    "id": "enw-28",
    "number": 28,
    "type": "single",
    "promptEn": "Is this word appropriate for an academic essay? \"Y'all\"",
    "promptVi": "Is this word appropriate for an academic essay? \"Y'all\"",
    "options": [
      {
        "id": "A",
        "textEn": "Yes",
        "textVi": "Yes"
      },
      {
        "id": "B",
        "textEn": "No",
        "textVi": "No"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "\"Y'all\" is a regional colloquial contraction and should not be used in academic essays.",
    "aiExplanationShortVi": "\"Y'all\" là từ rút gọn mang tính khẩu ngữ địa phương, không dùng trong bài luận học thuật.",
    "aiExplanationDetailEn": "Formal academic writing avoids contractions and regional slang.",
    "aiExplanationDetailVi": "Văn phong học thuật yêu cầu tránh từ viết tắt thông tục và tiếng lóng vùng miền.",
    "pollVotes": {
      "A": 9,
      "B": 123
    },
    "comments": []
  },
  {
    "id": "enw-29",
    "number": 29,
    "type": "single",
    "promptEn": "Which of the following is not an appropriate place to use a statistic in your research paper?",
    "promptVi": "Which of the following is not an appropriate place to use a statistic in your research paper?",
    "options": [
      {
        "id": "A",
        "textEn": "in the thesis statement",
        "textVi": "in the thesis statement"
      },
      {
        "id": "B",
        "textEn": "as one of several statistics in a statistics paragraph",
        "textVi": "as one of several statistics in a statistics paragraph"
      },
      {
        "id": "C",
        "textEn": "as a detail to support your own point",
        "textVi": "as a detail to support your own point"
      },
      {
        "id": "D",
        "textEn": "as a hook in the introduction",
        "textVi": "as a hook in the introduction"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Statistics belong in body evidence or hooks, not inside the thesis statement itself.",
    "aiExplanationShortVi": "Số liệu thống kê không nên đặt trực tiếp vào câu luận điểm (thesis statement).",
    "aiExplanationDetailEn": "A thesis statement should present an arguable claim, while statistics serve as supporting evidence in body paragraphs or an introductory hook.",
    "aiExplanationDetailVi": "Thesis statement là nhận định/lập luận chính; số liệu thống kê dùng để dẫn nhập (hook) hoặc làm bằng chứng ở thân bài.",
    "pollVotes": {
      "A": 124,
      "B": 10,
      "C": 10,
      "D": 10
    },
    "comments": []
  },
  {
    "id": "enw-30",
    "number": 30,
    "type": "single",
    "promptEn": "Most research papers share all of the following characteristics EXCEPT which one?",
    "promptVi": "Most research papers share all of the following characteristics EXCEPT which one?",
    "options": [
      {
        "id": "A",
        "textEn": "They have considerable length.",
        "textVi": "They have considerable length."
      },
      {
        "id": "B",
        "textEn": "They use sources.",
        "textVi": "They use sources."
      },
      {
        "id": "C",
        "textEn": "They are complex.",
        "textVi": "They are complex."
      },
      {
        "id": "D",
        "textEn": "They are worth 150 pts.",
        "textVi": "They are worth 150 pts."
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "\"Worth 150 pts\" is a course grading rule, not an inherent trait of research papers.",
    "aiExplanationShortVi": "\"Đáng giá 150 điểm\" chỉ là quy định chấm điểm của một môn học cụ thể, không phải đặc điểm chung của bài nghiên cứu.",
    "aiExplanationDetailEn": "Research papers generally share length, complexity, and reliance on external sources.",
    "aiExplanationDetailVi": "Các bài nghiên cứu thường có độ dài đáng kể, tính phức tạp và sử dụng tài liệu tham khảo.",
    "pollVotes": {
      "A": 11,
      "B": 11,
      "C": 11,
      "D": 125
    },
    "comments": []
  },
  {
    "id": "enw-31",
    "number": 31,
    "type": "single",
    "promptEn": "Which of the following would be the most effective thesis statement for a research paper?",
    "promptVi": "Which of the following would be the most effective thesis statement for a research paper?",
    "options": [
      {
        "id": "A",
        "textEn": "The tooth fairy and Santa Claus are imaginary characters for children.",
        "textVi": "The tooth fairy and Santa Claus are imaginary characters for children."
      },
      {
        "id": "B",
        "textEn": "The U.S. government should require that all companies pay men and women the same amount of money for equal work.",
        "textVi": "The U.S. government should require that all companies pay men and women the same amount of money for equal work."
      },
      {
        "id": "C",
        "textEn": "It's hotter in the oceans now than it was a few years ago, so something should be done about climate change.",
        "textVi": "It's hotter in the oceans now than it was a few years ago, so something should be done about climate change."
      },
      {
        "id": "D",
        "textEn": "I love my family very much because they always support me.",
        "textVi": "I love my family very much because they always support me."
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "Option B makes a clear, specific, and arguable policy claim.",
    "aiExplanationShortVi": "Đáp án B đưa ra một luận điểm rõ ràng, cụ thể và có tính tranh luận về chính sách.",
    "aiExplanationDetailEn": "Unlike factual, vague, or personal statements (A, C, D), B states a debatable position (\"should require...\") suitable for an academic argument.",
    "aiExplanationDetailVi": "Khác với các câu hiển nhiên, mơ hồ hay cảm tính (A, C, D), B là một lập luận có thể bảo vệ và phản biện.",
    "pollVotes": {
      "A": 12,
      "B": 126,
      "C": 12,
      "D": 12
    },
    "comments": []
  },
  {
    "id": "enw-32",
    "number": 32,
    "type": "single",
    "promptEn": "The reflection on the action research cycle should be evaluated in terms of quality of action research process and outcomes. quality of relationships, ______, process, and outcomes.",
    "promptVi": "The reflection on the action research cycle should be evaluated in terms of quality of action research process and outcomes. quality of relationships, ______, process, and outcomes.",
    "options": [
      {
        "id": "A",
        "textEn": "Context",
        "textVi": "Context"
      },
      {
        "id": "B",
        "textEn": "Attitude",
        "textVi": "Attitude"
      },
      {
        "id": "C",
        "textEn": "Motivation",
        "textVi": "Motivation"
      },
      {
        "id": "D",
        "textEn": "Beliefs",
        "textVi": "Beliefs"
      },
      {
        "id": "E",
        "textEn": "Perceptions",
        "textVi": "Perceptions"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Action research reflection evaluates context, relationships, process, and outcomes.",
    "aiExplanationShortVi": "Phản tư trong nghiên cứu hành động đánh giá qua: bối cảnh (Context), chất lượng quan hệ, quy trình và kết quả.",
    "aiExplanationDetailEn": "According to Coghlan & Brannick, reflection examines the organizational context alongside relationship quality, process, and outcomes.",
    "aiExplanationDetailVi": "Theo mô hình nghiên cứu hành động, cần xem xét bối cảnh thực tế cùng chất lượng tương tác và kết quả.",
    "pollVotes": {
      "A": 127,
      "B": 13,
      "C": 13,
      "D": 13,
      "E": 13
    },
    "comments": []
  },
  {
    "id": "enw-33",
    "number": 33,
    "type": "single",
    "promptEn": "The development of a scale commences with a concept that should be rated, such as the image of a brand or the quality of a service. The market researcher chooses opposite pairs of words or phrases (for instance, reliable (I) to unreliable (7)), which could be used to capture the concept. As a next step, respondents rate the concept on a scale, which is usually anchored from 1 to 7.",
    "promptVi": "The development of a scale commences with a concept that should be rated, such as the image of a brand or the quality of a service. The market researcher chooses opposite pairs of words or phrases (for instance, reliable (I) to unreliable (7)), which could be used to capture the concept. As a next step, respondents rate the concept on a scale, which is usually anchored from 1 to 7.",
    "options": [
      {
        "id": "A",
        "textEn": "Nominal",
        "textVi": "Nominal"
      },
      {
        "id": "B",
        "textEn": "Semantic differential",
        "textVi": "Semantic differential"
      },
      {
        "id": "C",
        "textEn": "Ordinal",
        "textVi": "Ordinal"
      },
      {
        "id": "D",
        "textEn": "Likert",
        "textVi": "Likert"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "A semantic differential scale uses bipolar opposite adjective pairs (e.g., 1 to 7).",
    "aiExplanationShortVi": "Thang đo đối nghĩa (Semantic differential) dùng các cặp tính từ trái nghĩa ở hai đầu thang (thường từ 1 đến 7).",
    "aiExplanationDetailEn": "Respondents rate a brand or service between opposite anchors such as \"reliable (1)\" and \"unreliable (7)\".",
    "aiExplanationDetailVi": "Người trả lời đánh dấu mức độ giữa hai cực đối lập như \"đáng tin cậy\" và \"không đáng tin cậy\".",
    "pollVotes": {
      "A": 14,
      "B": 128,
      "C": 14,
      "D": 14
    },
    "comments": []
  },
  {
    "id": "enw-34",
    "number": 34,
    "type": "single",
    "promptEn": "scale is a comparative scale in which key informants are requested to assign a constant sum of units such as points, euros, or dollars among a set of stimulus objects regarding some criterion.",
    "promptVi": "scale is a comparative scale in which key informants are requested to assign a constant sum of units such as points, euros, or dollars among a set of stimulus objects regarding some criterion.",
    "options": [
      {
        "id": "A",
        "textEn": "Ordinal",
        "textVi": "Ordinal"
      },
      {
        "id": "B",
        "textEn": "Nominal",
        "textVi": "Nominal"
      },
      {
        "id": "C",
        "textEn": "Semantic differential",
        "textVi": "Semantic differential"
      },
      {
        "id": "D",
        "textEn": "Likert",
        "textVi": "Likert"
      },
      {
        "id": "E",
        "textEn": "Constant sum",
        "textVi": "Constant sum"
      }
    ],
    "correctIds": [
      "E"
    ],
    "aiSuggestedIds": [
      "E"
    ],
    "aiExplanationShortEn": "A constant sum scale asks respondents to allocate a fixed total (e.g., 100 points) across items.",
    "aiExplanationShortVi": "Thang đo tổng hằng số (Constant sum) yêu cầu phân bổ một tổng điểm/đơn vị cố định cho các tiêu chí.",
    "aiExplanationDetailEn": "This comparative scale reveals the relative importance of each attribute by forcing trade-offs.",
    "aiExplanationDetailVi": "Thang đo so sánh này giúp thấy rõ mức độ ưu tiên tương đối giữa các yếu tố.",
    "pollVotes": {
      "A": 15,
      "B": 15,
      "C": 15,
      "D": 15,
      "E": 129
    },
    "comments": []
  },
  {
    "id": "enw-35",
    "number": 35,
    "type": "single",
    "promptEn": "The design of a qualitative study commences with broad ______ and the theoretical lens which shape and direct the study.",
    "promptVi": "The design of a qualitative study commences with broad ______ and the theoretical lens which shape and direct the study.",
    "options": [
      {
        "id": "A",
        "textEn": "Assumptions. Inquiry",
        "textVi": "Assumptions. Inquiry"
      },
      {
        "id": "B",
        "textEn": "Inspirations. Assumptions",
        "textVi": "Inspirations. Assumptions"
      },
      {
        "id": "C",
        "textEn": "Dreams. Assumptions",
        "textVi": "Dreams. Assumptions"
      },
      {
        "id": "D",
        "textEn": "Details. Structure",
        "textVi": "Details. Structure"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Qualitative study design begins with broad assumptions and a theoretical lens.",
    "aiExplanationShortVi": "Thiết kế nghiên cứu định tính bắt đầu từ các giả định (assumptions) rộng và lăng kính lý thuyết định hướng nghiên cứu (inquiry).",
    "aiExplanationDetailEn": "Creswell notes that qualitative inquiry starts with philosophical assumptions and interpretive frameworks.",
    "aiExplanationDetailVi": "Nghiên cứu định tính xuất phát từ các giả định nền tảng và khung lý thuyết dẫn dắt quá trình tìm hiểu.",
    "pollVotes": {
      "A": 130,
      "B": 16,
      "C": 16,
      "D": 16
    },
    "comments": []
  },
  {
    "id": "enw-36",
    "number": 36,
    "type": "single",
    "promptEn": "\"In exponential discriminative snowball sampling, the market researcher screens very carefully the individuals before accepting them in the final sample.\" Is the above statement true or false?",
    "promptVi": "\"In exponential discriminative snowball sampling, the market researcher screens very carefully the individuals before accepting them in the final sample.\" Is the above statement true or false?",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "True — in discriminative snowball sampling, the researcher screens referrals carefully.",
    "aiExplanationShortVi": "Đúng (True) — trong chọn mẫu quả cầu tuyết phân biệt theo cấp số nhân, nhà nghiên cứu sàng lọc kỹ đối tượng trước khi đưa vào mẫu.",
    "aiExplanationDetailEn": "Unlike non-discriminative snowball sampling, only referrals meeting specific criteria are accepted.",
    "aiExplanationDetailVi": "Người nghiên cứu chọn lọc những người được giới thiệu phù hợp tiêu chí mới đưa vào mẫu cuối cùng.",
    "pollVotes": {
      "A": 131,
      "B": 5
    },
    "comments": []
  },
  {
    "id": "enw-37",
    "number": 37,
    "type": "single",
    "promptEn": "By investigating attitudes and behaviours using a case study approach through different points of time refers to a longitudinal case study methodology.",
    "promptVi": "By investigating attitudes and behaviours using a case study approach through different points of time refers to a longitudinal case study methodology.",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "True — studying the same case across multiple time points is a longitudinal case study.",
    "aiExplanationShortVi": "Đúng (True) — theo dõi thái độ và hành vi qua nhiều mốc thời gian khác nhau là phương pháp nghiên cứu tình huống theo chiều dọc (longitudinal).",
    "aiExplanationDetailEn": "Longitudinal designs capture changes and trends over time rather than a single snapshot.",
    "aiExplanationDetailVi": "Thiết kế theo chiều dọc giúp quan sát sự thay đổi và xu hướng qua thời gian.",
    "pollVotes": {
      "A": 132,
      "B": 6
    },
    "comments": []
  },
  {
    "id": "enw-38",
    "number": 38,
    "type": "single",
    "promptEn": "include(s) a collection of different and integrated databases developed in supporting decision-making and solving of problems. The data which are included can be accessed through data mining approaches.",
    "promptVi": "include(s) a collection of different and integrated databases developed in supporting decision-making and solving of problems. The data which are included can be accessed through data mining approaches.",
    "options": [
      {
        "id": "A",
        "textEn": "Datawarehouse",
        "textVi": "Datawarehouse"
      },
      {
        "id": "B",
        "textEn": "Warehouse",
        "textVi": "Warehouse"
      },
      {
        "id": "C",
        "textEn": "Record",
        "textVi": "Record"
      },
      {
        "id": "D",
        "textEn": "Research document",
        "textVi": "Research document"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "A data warehouse integrates multiple databases to support data mining and decisions.",
    "aiExplanationShortVi": "Kho dữ liệu (Datawarehouse) tích hợp nhiều cơ sở dữ liệu phục vụ khai phá dữ liệu và hỗ trợ ra quyết định.",
    "aiExplanationDetailEn": "Data warehouses consolidate historical and operational data for analytical querying.",
    "aiExplanationDetailVi": "Data warehouse lưu trữ tập trung dữ liệu đã chuẩn hóa để phân tích chiến lược.",
    "pollVotes": {
      "A": 133,
      "B": 7,
      "C": 7,
      "D": 7
    },
    "comments": []
  },
  {
    "id": "enw-39",
    "number": 39,
    "type": "single",
    "promptEn": "Market research assists companies in moving in the right manner, and in this vein, companies can use the collected information in order to improve strategic decision-making and to improve customer",
    "promptVi": "Market research assists companies in moving in the right manner, and in this vein, companies can use the collected information in order to improve strategic decision-making and to improve customer",
    "options": [
      {
        "id": "A",
        "textEn": "Metrics",
        "textVi": "Metrics"
      },
      {
        "id": "B",
        "textEn": "Satisfaction",
        "textVi": "Satisfaction"
      },
      {
        "id": "C",
        "textEn": "Appearance",
        "textVi": "Appearance"
      },
      {
        "id": "D",
        "textEn": "Focus",
        "textVi": "Focus"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "Market research helps companies make better decisions and boost customer satisfaction.",
    "aiExplanationShortVi": "Nghiên cứu thị trường giúp cải thiện quyết định chiến lược và nâng cao sự hài lòng của khách hàng (Satisfaction).",
    "aiExplanationDetailEn": "Understanding customer needs directly translates into higher satisfaction and loyalty.",
    "aiExplanationDetailVi": "Hiểu đúng nhu cầu khách hàng giúp doanh nghiệp phục vụ tốt hơn và tăng mức độ hài lòng.",
    "pollVotes": {
      "A": 8,
      "B": 134,
      "C": 8,
      "D": 8
    },
    "comments": []
  },
  {
    "id": "enw-40",
    "number": 40,
    "type": "single",
    "promptEn": "The unstructured nature of the interview necessitates the researcher to have the competence in gathering and the information collected.",
    "promptVi": "The unstructured nature of the interview necessitates the researcher to have the competence in gathering and the information collected.",
    "options": [
      {
        "id": "A",
        "textEn": "Writing",
        "textVi": "Writing"
      },
      {
        "id": "B",
        "textEn": "Interpreting",
        "textVi": "Interpreting"
      },
      {
        "id": "C",
        "textEn": "Remembering",
        "textVi": "Remembering"
      },
      {
        "id": "D",
        "textEn": "Paraphrasing",
        "textVi": "Paraphrasing"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "Unstructured interviews require strong skills in gathering and interpreting data.",
    "aiExplanationShortVi": "Phỏng vấn phi cấu trúc đòi hỏi nhà nghiên cứu có năng lực thu thập và diễn giải (Interpreting) thông tin.",
    "aiExplanationDetailEn": "Because responses are open-ended and conversational, the researcher must accurately interpret themes and meanings.",
    "aiExplanationDetailVi": "Do câu trả lời mở và linh hoạt, người nghiên cứu phải biết diễn giải đúng ý nghĩa thu được.",
    "pollVotes": {
      "A": 9,
      "B": 135,
      "C": 9,
      "D": 9
    },
    "comments": []
  },
  {
    "id": "enw-41",
    "number": 41,
    "type": "single",
    "promptEn": "Well-trained researchers can enhance",
    "promptVi": "Well-trained researchers can enhance",
    "options": [
      {
        "id": "A",
        "textEn": "Response",
        "textVi": "Response"
      },
      {
        "id": "B",
        "textEn": "Percentage",
        "textVi": "Percentage"
      },
      {
        "id": "C",
        "textEn": "Question",
        "textVi": "Question"
      },
      {
        "id": "D",
        "textEn": "Questionnaire",
        "textVi": "Questionnaire"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Well-trained interviewers/researchers improve survey response rates.",
    "aiExplanationShortVi": "Nhà nghiên cứu được đào tạo bài bản giúp nâng cao tỷ lệ phản hồi (Response) của người tham gia.",
    "aiExplanationDetailEn": "Skilled researchers build rapport, clarify questions, and minimize refusals.",
    "aiExplanationDetailVi": "Kỹ năng giao tiếp và đặt câu hỏi tốt giúp giảm tỷ lệ từ chối tham gia.",
    "pollVotes": {
      "A": 136,
      "B": 10,
      "C": 10,
      "D": 10
    },
    "comments": []
  },
  {
    "id": "enw-42",
    "number": 42,
    "type": "single",
    "promptEn": "You are asked to review a theoretical research paper. In which of the following quality dimensions you expect the paper to be particularly strong? Select 01 correct answer.",
    "promptVi": "You are asked to review a theoretical research paper. In which of the following quality dimensions you expect the paper to be particularly strong? Select 01 correct answer.",
    "options": [
      {
        "id": "A",
        "textEn": "Originality",
        "textVi": "Originality"
      },
      {
        "id": "B",
        "textEn": "Rigor",
        "textVi": "Rigor"
      },
      {
        "id": "C",
        "textEn": "Significance",
        "textVi": "Significance"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "Theoretical papers are expected to be especially strong in logical/mathematical rigor.",
    "aiExplanationShortVi": "Bài báo nghiên cứu lý thuyết đòi hỏi đặc biệt cao về tính chặt chẽ, logic (Rigor).",
    "aiExplanationDetailEn": "Sound proofs, consistent definitions, and formal derivations (rigor) are central to theoretical work.",
    "aiExplanationDetailVi": "Lập luận, chứng minh lý thuyết cần sự chặt chẽ và nhất quán tuyệt đối.",
    "pollVotes": {
      "A": 11,
      "B": 137,
      "C": 11
    },
    "comments": []
  },
  {
    "id": "enw-43",
    "number": 43,
    "type": "single",
    "promptEn": "This question is about originality. When can a research result be defined as original?",
    "promptVi": "This question is about originality. When can a research result be defined as original?",
    "options": [
      {
        "id": "A",
        "textEn": "The research result was unexpected.",
        "textVi": "The research result was unexpected."
      },
      {
        "id": "B",
        "textEn": "The research result was very hard to achieve.",
        "textVi": "The research result was very hard to achieve."
      },
      {
        "id": "C",
        "textEn": "The process through which the research led to the result is novel.",
        "textVi": "The process through which the research led to the result is novel."
      },
      {
        "id": "D",
        "textEn": "The research result was not known before.",
        "textVi": "The research result was not known before."
      },
      {
        "id": "E",
        "textEn": "The research result can lead to a useful product.",
        "textVi": "The research result can lead to a useful product."
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "A research result is original when it was not previously known.",
    "aiExplanationShortVi": "Tính mới/độc đáo (originality) nghĩa là kết quả nghiên cứu đó chưa từng được biết đến trước đây.",
    "aiExplanationDetailEn": "Originality refers to contributing new knowledge rather than simply being difficult or unexpected.",
    "aiExplanationDetailVi": "Originality thể hiện ở việc tạo ra tri thức mới chưa có trong tài liệu trước đó.",
    "pollVotes": {
      "A": 12,
      "B": 12,
      "C": 12,
      "D": 138,
      "E": 12
    },
    "comments": []
  },
  {
    "id": "enw-44",
    "number": 44,
    "type": "single",
    "promptEn": "Which of the following statements about research are valid?",
    "promptVi": "Which of the following statements about research are valid?",
    "options": [
      {
        "id": "A",
        "textEn": "Research is only inspired by practical problems observed in the physical world.",
        "textVi": "Research is only inspired by practical problems observed in the physical world."
      },
      {
        "id": "B",
        "textEn": "Research has to be purely speculative, disconnected from practical concerns that would only be distractions.",
        "textVi": "Research has to be purely speculative, disconnected from practical concerns that would only be distractions."
      },
      {
        "id": "C",
        "textEn": "Research may generate new knowledge. New knowledge may generate innovations that may favor progress of society.",
        "textVi": "Research may generate new knowledge. New knowledge may generate innovations that may favor progress of society."
      },
      {
        "id": "D",
        "textEn": "Research does not require other investments than salaries for researchers.",
        "textVi": "Research does not require other investments than salaries for researchers."
      },
      {
        "id": "E",
        "textEn": "Research is only a hobby of talented individuals, who can afford investing their time and effort in it.",
        "textVi": "Research is only a hobby of talented individuals, who can afford investing their time and effort in it."
      }
    ],
    "correctIds": [
      "C"
    ],
    "aiSuggestedIds": [
      "C"
    ],
    "aiExplanationShortEn": "Research generates new knowledge, which drives innovation and societal progress.",
    "aiExplanationShortVi": "Nghiên cứu tạo ra tri thức mới, từ đó thúc đẩy đổi mới sáng tạo và tiến bộ xã hội.",
    "aiExplanationDetailEn": "Research is neither purely speculative nor merely a hobby; it requires investment and produces valuable knowledge.",
    "aiExplanationDetailVi": "Nghiên cứu có thể xuất phát từ cả thực tiễn lẫn lý thuyết, tạo ra tri thức mới có ích cho xã hội.",
    "pollVotes": {
      "A": 13,
      "B": 13,
      "C": 139,
      "D": 13,
      "E": 13
    },
    "comments": []
  },
  {
    "id": "enw-45",
    "number": 45,
    "type": "multi",
    "promptEn": "Which of the following statements about funded research programs are appropriate? (Select 2 correct answers)",
    "promptVi": "Which of the following statements about funded research programs are appropriate? (Select 2 correct answers)",
    "options": [
      {
        "id": "A",
        "textEn": "A bottom-up research program only supports research that is motivated by current, practical needs of industry.",
        "textVi": "A bottom-up research program only supports research that is motivated by current, practical needs of industry."
      },
      {
        "id": "B",
        "textEn": "A top-down research program gives researchers maximum freedom in selecting research topics.",
        "textVi": "A top-down research program gives researchers maximum freedom in selecting research topics."
      },
      {
        "id": "C",
        "textEn": "A bottom-up research program allows researchers to select any possible research topic, and proposals are selected for funding only based on their originality, significance, and rigor.",
        "textVi": "A bottom-up research program allows researchers to select any possible research topic, and proposals are selected for funding only based on their originality, significance, and rigor."
      },
      {
        "id": "D",
        "textEn": "A top-down research program defines precisely the research topics that can be funded and should be addressed by applicants.",
        "textVi": "A top-down research program defines precisely the research topics that can be funded and should be addressed by applicants."
      },
      {
        "id": "E",
        "textEn": "A top-down research program only funds research that aims at an empirical evaluation in a practical setting of previously achieved theoretical results.",
        "textVi": "A top-down research program only funds research that aims at an empirical evaluation in a practical setting of previously achieved theoretical results."
      }
    ],
    "correctIds": [
      "C",
      "D"
    ],
    "aiSuggestedIds": [
      "C",
      "D"
    ],
    "aiExplanationShortEn": "Bottom-up programs fund researcher-chosen topics by merit (C); top-down programs define specific topics (D).",
    "aiExplanationShortVi": "Chương trình bottom-up cho phép tự chọn đề tài và xét theo chất lượng (C); top-down xác định rõ chủ đề cần nghiên cứu (D).",
    "aiExplanationDetailEn": "Bottom-up = investigator-driven (judged on originality, significance, rigor); Top-down = mission-driven with predefined topics.",
    "aiExplanationDetailVi": "Bottom-up trao quyền chọn đề tài cho nhà nghiên cứu; Top-down đặt hàng theo chủ đề định sẵn.",
    "pollVotes": {
      "A": 14,
      "B": 14,
      "C": 140,
      "D": 140,
      "E": 14
    },
    "comments": []
  },
  {
    "id": "enw-46",
    "number": 46,
    "type": "single",
    "promptEn": "Which of the following internet sites would be acceptable to use when searching for sources for a research paper?",
    "promptVi": "Which of the following internet sites would be acceptable to use when searching for sources for a research paper?",
    "options": [
      {
        "id": "A",
        "textEn": "www.google.com",
        "textVi": "www.google.com"
      },
      {
        "id": "B",
        "textEn": "www.yahoo.com",
        "textVi": "www.yahoo.com"
      },
      {
        "id": "C",
        "textEn": "www.bing.com",
        "textVi": "www.bing.com"
      },
      {
        "id": "D",
        "textEn": "scholar.google.com",
        "textVi": "scholar.google.com"
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "Google Scholar (scholar.google.com) indexes academic papers, unlike general search engines.",
    "aiExplanationShortVi": "Google Scholar (scholar.google.com) chuyên tìm kiếm tài liệu học thuật, phù hợp cho bài nghiên cứu.",
    "aiExplanationDetailEn": "General web engines (Google, Yahoo, Bing) mix commercial and unvetted pages with scholarly ones.",
    "aiExplanationDetailVi": "Các công cụ tìm kiếm phổ thông không lọc riêng tài liệu học thuật như Google Scholar.",
    "pollVotes": {
      "A": 15,
      "B": 15,
      "C": 15,
      "D": 141
    },
    "comments": []
  },
  {
    "id": "enw-47",
    "number": 47,
    "type": "single",
    "promptEn": "According to the lecture, where is the best place to look for sources for a research paper?",
    "promptVi": "According to the lecture, where is the best place to look for sources for a research paper?",
    "options": [
      {
        "id": "A",
        "textEn": "library databases",
        "textVi": "library databases"
      },
      {
        "id": "B",
        "textEn": "Google Scholar",
        "textVi": "Google Scholar"
      },
      {
        "id": "C",
        "textEn": "Google",
        "textVi": "Google"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Library databases are the best primary place for peer-reviewed academic sources.",
    "aiExplanationShortVi": "Cơ sở dữ liệu thư viện (library databases) là nơi tốt nhất để tìm nguồn tài liệu học thuật.",
    "aiExplanationDetailEn": "University library databases provide full-text access to vetted journals and academic books.",
    "aiExplanationDetailVi": "Thư viện cung cấp quyền truy cập đầy đủ tới các tạp chí khoa học uy tín.",
    "pollVotes": {
      "A": 142,
      "B": 16,
      "C": 16
    },
    "comments": []
  },
  {
    "id": "enw-48",
    "number": 48,
    "type": "single",
    "promptEn": "What is the purpose of an annotated bibliography?",
    "promptVi": "What is the purpose of an annotated bibliography?",
    "options": [
      {
        "id": "A",
        "textEn": "to help you develop your research paper",
        "textVi": "to help you develop your research paper"
      },
      {
        "id": "B",
        "textEn": "to help you think of search terms for your research",
        "textVi": "to help you think of search terms for your research"
      },
      {
        "id": "C",
        "textEn": "to give you more work to do when you have a research assignment",
        "textVi": "to give you more work to do when you have a research assignment"
      },
      {
        "id": "D",
        "textEn": "to help you summarize and evaluate your sources",
        "textVi": "to help you summarize and evaluate your sources"
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "Its purpose is to summarize and evaluate your sources.",
    "aiExplanationShortVi": "Mục đích của annotated bibliography là giúp bạn tóm tắt và đánh giá các nguồn tài liệu tham khảo.",
    "aiExplanationDetailEn": "Writing annotations helps clarify how each source fits into your research argument.",
    "aiExplanationDetailVi": "Việc tóm tắt và đánh giá giúp xác định giá trị sử dụng của từng tài liệu cho bài viết.",
    "pollVotes": {
      "A": 5,
      "B": 5,
      "C": 5,
      "D": 143
    },
    "comments": []
  },
  {
    "id": "enw-49",
    "number": 49,
    "type": "single",
    "promptEn": "Which of the following groups of words is definitely not on the Academic Word List?",
    "promptVi": "Which of the following groups of words is definitely not on the Academic Word List?",
    "options": [
      {
        "id": "A",
        "textEn": "error, alter, reject",
        "textVi": "error, alter, reject"
      },
      {
        "id": "B",
        "textEn": "trashy, know-it-all, grouchy",
        "textVi": "trashy, know-it-all, grouchy"
      },
      {
        "id": "C",
        "textEn": "capable, display, incorporate",
        "textVi": "capable, display, incorporate"
      },
      {
        "id": "D",
        "textEn": "locate, remove, specify",
        "textVi": "locate, remove, specify"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "\"Trashy, know-it-all, grouchy\" are informal/colloquial words, not on the Academic Word List.",
    "aiExplanationShortVi": "\"Trashy, know-it-all, grouchy\" là từ ngữ thông tục/cảm tính, chắc chắn không nằm trong Academic Word List.",
    "aiExplanationDetailEn": "Words like \"error, alter, reject, capable, display, incorporate, locate, remove, specify\" are formal academic vocabulary.",
    "aiExplanationDetailVi": "Các nhóm từ còn lại đều là từ vựng học thuật chuẩn.",
    "pollVotes": {
      "A": 6,
      "B": 144,
      "C": 6,
      "D": 6
    },
    "comments": []
  },
  {
    "id": "enw-50",
    "number": 50,
    "type": "single",
    "promptEn": "The success of an in-depth interview depends on the",
    "promptVi": "The success of an in-depth interview depends on the",
    "options": [
      {
        "id": "A",
        "textEn": "Skills",
        "textVi": "Skills"
      },
      {
        "id": "B",
        "textEn": "Accent",
        "textVi": "Accent"
      },
      {
        "id": "C",
        "textEn": "Questions",
        "textVi": "Questions"
      },
      {
        "id": "D",
        "textEn": "Charisma",
        "textVi": "Charisma"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "The success of an in-depth interview depends heavily on the skills of the interviewer.",
    "aiExplanationShortVi": "Thành công của phỏng vấn sâu phụ thuộc lớn vào kỹ năng (Skills) của người phỏng vấn.",
    "aiExplanationDetailEn": "Probing, active listening, and building trust are key interviewer skills.",
    "aiExplanationDetailVi": "Kỹ năng lắng nghe, đặt câu hỏi đào sâu và tạo sự tin tưởng quyết định chất lượng buổi phỏng vấn.",
    "pollVotes": {
      "A": 120,
      "B": 7,
      "C": 7,
      "D": 7
    },
    "comments": []
  },
  {
    "id": "enw-51",
    "number": 51,
    "type": "single",
    "promptEn": "Non-comparative scaling techniques include the semantic differential scale, the stapel scale, and the scale.",
    "promptVi": "Non-comparative scaling techniques include the semantic differential scale, the stapel scale, and the scale.",
    "options": [
      {
        "id": "A",
        "textEn": "Q-sort",
        "textVi": "Q-sort"
      },
      {
        "id": "B",
        "textEn": "Rank order",
        "textVi": "Rank order"
      },
      {
        "id": "C",
        "textEn": "Paired comparison",
        "textVi": "Paired comparison"
      },
      {
        "id": "D",
        "textEn": "Likert",
        "textVi": "Likert"
      },
      {
        "id": "E",
        "textEn": "Constant sum",
        "textVi": "Constant sum"
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "Non-comparative scales include semantic differential, Stapel, and Likert scales.",
    "aiExplanationShortVi": "Các kỹ thuật thang đo phi so sánh gồm: semantic differential, Stapel và thang đo Likert.",
    "aiExplanationDetailEn": "Q-sort, rank order, paired comparison, and constant sum are all comparative scaling techniques.",
    "aiExplanationDetailVi": "Q-sort, rank order, paired comparison và constant sum đều thuộc nhóm thang đo so sánh.",
    "pollVotes": {
      "A": 8,
      "B": 8,
      "C": 8,
      "D": 121,
      "E": 8
    },
    "comments": []
  },
  {
    "id": "enw-52",
    "number": 52,
    "type": "single",
    "promptEn": "In structured data collection a formal research instrument is developed and the different questions are offered in a order.",
    "promptVi": "In structured data collection a formal research instrument is developed and the different questions are offered in a order.",
    "options": [
      {
        "id": "A",
        "textEn": "Pre-arranged",
        "textVi": "Pre-arranged"
      },
      {
        "id": "B",
        "textEn": "Random",
        "textVi": "Random"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Structured data collection presents questions in a pre-arranged order.",
    "aiExplanationShortVi": "Trong thu thập dữ liệu có cấu trúc, các câu hỏi được sắp xếp theo thứ tự định sẵn (Pre-arranged).",
    "aiExplanationDetailEn": "A fixed sequence ensures consistency across all interviews or questionnaires.",
    "aiExplanationDetailVi": "Thứ tự cố định giúp đảm bảo tính nhất quán khi thu thập dữ liệu trên diện rộng.",
    "pollVotes": {
      "A": 122,
      "B": 9
    },
    "comments": []
  },
  {
    "id": "enw-53",
    "number": 53,
    "type": "single",
    "promptEn": "\"Survey questionnaires can be administered through the use of different modes. Those being, telephone interviews, personal interviews, mail interviews, and online interviews.\" Is the above statement true or false?",
    "promptVi": "\"Survey questionnaires can be administered through the use of different modes. Those being, telephone interviews, personal interviews, mail interviews, and online interviews.\" Is the above statement true or false?",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "True — wait: on the screenshot AI suggested B, but standard theory says surveys can use telephone, personal, mail, and online modes.",
    "aiExplanationShortVi": "Đáp án trên ảnh là B (False) hoặc A (True) tùy đề gốc — bảng hỏi có thể triển khai qua điện thoại, trực tiếp, thư tín và trực tuyến.",
    "aiExplanationDetailEn": "Check the exact wording in your course slides: standard market research textbooks list telephone, personal, mail, and electronic/online interviews as the four survey administration modes.",
    "aiExplanationDetailVi": "Lưu ý: Trong giáo trình nghiên cứu thị trường, khảo sát có 4 hình thức phổ biến là điện thoại, trực tiếp, gửi thư và trực tuyến; ảnh gốc ghi đáp án AI tham khảo là B.",
    "pollVotes": {
      "A": 10,
      "B": 123
    },
    "comments": []
  },
  {
    "id": "enw-54",
    "number": 54,
    "type": "single",
    "promptEn": "In a collective case study or chooses a case study the issue to be investigated is selected but the researcher number of case studies to depict the issue. Such an action helps to investigate different aspects of the issue under investigation.",
    "promptVi": "In a collective case study or chooses a case study the issue to be investigated is selected but the researcher number of case studies to depict the issue. Such an action helps to investigate different aspects of the issue under investigation.",
    "options": [
      {
        "id": "A",
        "textEn": "Random",
        "textVi": "Random"
      },
      {
        "id": "B",
        "textEn": "Multiple",
        "textVi": "Multiple"
      },
      {
        "id": "C",
        "textEn": "Experimental",
        "textVi": "Experimental"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "A collective case study is also known as a multiple case study.",
    "aiExplanationShortVi": "Nghiên cứu tình huống tập thể (collective case study) còn gọi là nghiên cứu đa tình huống (Multiple case study).",
    "aiExplanationDetailEn": "The researcher selects multiple cases to illustrate different aspects of the same issue.",
    "aiExplanationDetailVi": "Nhà nghiên cứu chọn nhiều trường hợp (multiple cases) để soi chiếu các khía cạnh khác nhau của vấn đề.",
    "pollVotes": {
      "A": 11,
      "B": 124,
      "C": 11
    },
    "comments": []
  },
  {
    "id": "enw-55",
    "number": 55,
    "type": "single",
    "promptEn": "Structured refers to the level of ______ that is used during the data collection procedure.",
    "promptVi": "Structured refers to the level of ______ that is used during the data collection procedure.",
    "options": [
      {
        "id": "A",
        "textEn": "Standardisation",
        "textVi": "Standardisation"
      },
      {
        "id": "B",
        "textEn": "Variation",
        "textVi": "Variation"
      },
      {
        "id": "C",
        "textEn": "Collaboration",
        "textVi": "Collaboration"
      },
      {
        "id": "D",
        "textEn": "Creativity",
        "textVi": "Creativity"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "\"Structured\" refers to the level of standardisation in data collection.",
    "aiExplanationShortVi": "\"Structured\" (có cấu trúc) đề cập đến mức độ chuẩn hóa (Standardisation) trong quy trình thu thập dữ liệu.",
    "aiExplanationDetailEn": "High structure means standardized questions, order, and response formats.",
    "aiExplanationDetailVi": "Cấu trúc càng cao thì mức độ chuẩn hóa câu hỏi và quy trình càng chặt chẽ.",
    "pollVotes": {
      "A": 125,
      "B": 12,
      "C": 12,
      "D": 12
    },
    "comments": []
  },
  {
    "id": "enw-56",
    "number": 56,
    "type": "single",
    "promptEn": "In an action research project during the stage the plans are implemented and interventions are made collaboratively between the researcher and the research participants.",
    "promptVi": "In an action research project during the stage the plans are implemented and interventions are made collaboratively between the researcher and the research participants.",
    "options": [
      {
        "id": "A",
        "textEn": "Observe",
        "textVi": "Observe"
      },
      {
        "id": "B",
        "textEn": "Reflect",
        "textVi": "Reflect"
      },
      {
        "id": "C",
        "textEn": "Plan",
        "textVi": "Plan"
      },
      {
        "id": "D",
        "textEn": "Pre-step",
        "textVi": "Pre-step"
      },
      {
        "id": "E",
        "textEn": "Act",
        "textVi": "Act"
      }
    ],
    "correctIds": [
      "E"
    ],
    "aiSuggestedIds": [
      "E"
    ],
    "aiExplanationShortEn": "During the Act stage, plans are implemented and interventions are made collaboratively.",
    "aiExplanationShortVi": "Ở giai đoạn Hành động (Act), các kế hoạch được triển khai và can thiệp thực tế.",
    "aiExplanationDetailEn": "Action research cycles typically move through Plan -> Act -> Observe -> Reflect.",
    "aiExplanationDetailVi": "Chu trình nghiên cứu hành động gồm: Lập kế hoạch (Plan) -> Hành động (Act) -> Quan sát (Observe) -> Phản tư (Reflect).",
    "pollVotes": {
      "A": 13,
      "B": 13,
      "C": 13,
      "D": 13,
      "E": 126
    },
    "comments": []
  },
  {
    "id": "enw-57",
    "number": 57,
    "type": "single",
    "promptEn": "is defined as the procedure of placing key informants on a continuum regarding their attitude towards a certain product or product line.",
    "promptVi": "is defined as the procedure of placing key informants on a continuum regarding their attitude towards a certain product or product line.",
    "options": [
      {
        "id": "A",
        "textEn": "Measuring",
        "textVi": "Measuring"
      },
      {
        "id": "B",
        "textEn": "Assessing",
        "textVi": "Assessing"
      },
      {
        "id": "C",
        "textEn": "Scaling",
        "textVi": "Scaling"
      },
      {
        "id": "D",
        "textEn": "Reconfiguring",
        "textVi": "Reconfiguring"
      }
    ],
    "correctIds": [
      "C"
    ],
    "aiSuggestedIds": [
      "C"
    ],
    "aiExplanationShortEn": "Scaling is the process of placing respondents on a continuum of attitudes.",
    "aiExplanationShortVi": "Đo lường thang đo (Scaling) là quá trình định vị người trả lời trên một trục liên tục về thái độ của họ.",
    "aiExplanationDetailEn": "Scaling translates qualitative attitudes into numerical positions along a continuum.",
    "aiExplanationDetailVi": "Scaling giúp lượng hóa thái độ của đối tượng khảo sát trên một dải liên tục.",
    "pollVotes": {
      "A": 14,
      "B": 14,
      "C": 127,
      "D": 14
    },
    "comments": []
  },
  {
    "id": "enw-58",
    "number": 58,
    "type": "single",
    "promptEn": "scale is a ranking scale in which numbers are allocated to objects to demonstrate the degree to which objects have some attributes. It permits identifying whether an object has more or less of an attribute than another object but not how much more or less. An example of such a scale is the ranking of service quality offered by a number of banks.",
    "promptVi": "scale is a ranking scale in which numbers are allocated to objects to demonstrate the degree to which objects have some attributes. It permits identifying whether an object has more or less of an attribute than another object but not how much more or less. An example of such a scale is the ranking of service quality offered by a number of banks.",
    "options": [
      {
        "id": "A",
        "textEn": "Ordinal",
        "textVi": "Ordinal"
      },
      {
        "id": "B",
        "textEn": "Ratio",
        "textVi": "Ratio"
      },
      {
        "id": "C",
        "textEn": "Interval",
        "textVi": "Interval"
      },
      {
        "id": "D",
        "textEn": "Nominal",
        "textVi": "Nominal"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "An ordinal scale ranks objects by order (more/less) without measuring exact differences.",
    "aiExplanationShortVi": "Thang đo thứ bậc (Ordinal) xếp hạng đối tượng theo thứ tự hơn/kém nhưng không đo khoảng cách chính xác giữa các bậc.",
    "aiExplanationDetailEn": "For example, ranking service quality as 1st, 2nd, 3rd shows order, not how much better 1st is than 2nd.",
    "aiExplanationDetailVi": "Ví dụ xếp hạng chất lượng dịch vụ hạng 1, 2, 3 chỉ cho biết thứ tự, không biết chênh lệch cụ thể.",
    "pollVotes": {
      "A": 128,
      "B": 15,
      "C": 15,
      "D": 15
    },
    "comments": []
  },
  {
    "id": "enw-59",
    "number": 59,
    "type": "single",
    "promptEn": "In scale, a single adjective (e.g., user-friendly, high quality) is located in the center of the scale, which usually is a 10-point scale that ranges from +5 to -5. The approach is designed to operationalize the direction and the intensity of the attitudes at the same time.",
    "promptVi": "In scale, a single adjective (e.g., user-friendly, high quality) is located in the center of the scale, which usually is a 10-point scale that ranges from +5 to -5. The approach is designed to operationalize the direction and the intensity of the attitudes at the same time.",
    "options": [
      {
        "id": "A",
        "textEn": "Likert",
        "textVi": "Likert"
      },
      {
        "id": "B",
        "textEn": "Stapel",
        "textVi": "Stapel"
      },
      {
        "id": "C",
        "textEn": "Ordinal",
        "textVi": "Ordinal"
      },
      {
        "id": "D",
        "textEn": "Nominal",
        "textVi": "Nominal"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "A Stapel scale places a single adjective in the center with a 10-point (+5 to -5) range.",
    "aiExplanationShortVi": "Thang đo Stapel đặt một tính từ đơn ở chính giữa và chia 10 mức từ +5 đến -5.",
    "aiExplanationDetailEn": "It measures both the direction (+ or -) and intensity of the respondent’s attitude simultaneously.",
    "aiExplanationDetailVi": "Thang đo này đo đồng thời cả chiều hướng (tích cực/tiêu cực) và cường độ thái độ.",
    "pollVotes": {
      "A": 16,
      "B": 129,
      "C": 16,
      "D": 16
    },
    "comments": []
  },
  {
    "id": "enw-60",
    "number": 60,
    "type": "single",
    "promptEn": "sampling is considered as a two-stage restricted judgemental sampling which is adopted extensively in street interviewing.",
    "promptVi": "sampling is considered as a two-stage restricted judgemental sampling which is adopted extensively in street interviewing.",
    "options": [
      {
        "id": "A",
        "textEn": "Random",
        "textVi": "Random"
      },
      {
        "id": "B",
        "textEn": "Convenience",
        "textVi": "Convenience"
      },
      {
        "id": "C",
        "textEn": "Quota",
        "textVi": "Quota"
      },
      {
        "id": "D",
        "textEn": "Probability",
        "textVi": "Probability"
      }
    ],
    "correctIds": [
      "C"
    ],
    "aiSuggestedIds": [
      "C"
    ],
    "aiExplanationShortEn": "Quota sampling is a two-stage restricted judgemental sampling common in street interviews.",
    "aiExplanationShortVi": "Chọn mẫu định mức (Quota sampling) là phương pháp chọn mẫu phán đoán 2 giai đoạn, thường dùng khi phỏng vấn ngoài đường.",
    "aiExplanationDetailEn": "First, control categories/quotas (e.g., age, gender) are set; second, interviewers select convenient respondents matching those quotas.",
    "aiExplanationDetailVi": "Giai đoạn 1 xác định tỷ lệ các nhóm (tuổi, giới tính); giai đoạn 2 chọn người phỏng vấn đáp ứng đúng định mức đó.",
    "pollVotes": {
      "A": 5,
      "B": 5,
      "C": 130,
      "D": 5
    },
    "comments": []
  },
  {
    "id": "enw-61",
    "number": 61,
    "type": "multi",
    "promptEn": "Deduction vs. induction. Select 3 correct statements:",
    "promptVi": "Deduction vs. induction. Select 3 correct statements:",
    "options": [
      {
        "id": "A",
        "textEn": "In deductive inference, the consequences of true premises must be further validated by experiments before they can be accepted as a truth.",
        "textVi": "In deductive inference, the consequences of true premises must be further validated by experiments before they can be accepted as a truth."
      },
      {
        "id": "B",
        "textEn": "Modus ponens is a typical deductive inference rule.",
        "textVi": "Modus ponens is a typical deductive inference rule."
      },
      {
        "id": "C",
        "textEn": "In deductive inference, the consequences are guaranteed to be true if premises are true.",
        "textVi": "In deductive inference, the consequences are guaranteed to be true if premises are true."
      },
      {
        "id": "D",
        "textEn": "Deductive inferences can be used to generate predictions from a given theory.",
        "textVi": "Deductive inferences can be used to generate predictions from a given theory."
      },
      {
        "id": "E",
        "textEn": "Inductive inference guarantees the truth of its conclusions whenever premises are true.",
        "textVi": "Inductive inference guarantees the truth of its conclusions whenever premises are true."
      }
    ],
    "correctIds": [
      "B",
      "C",
      "D"
    ],
    "aiSuggestedIds": [
      "B",
      "C",
      "D"
    ],
    "aiExplanationShortEn": "In deduction, modus ponens applies (B), true premises guarantee true conclusions (C), and it generates predictions (D).",
    "aiExplanationShortVi": "Suy diễn (deduction) dùng quy tắc modus ponens (B), tiền đề đúng đảm bảo kết luận đúng (C) và dùng để tạo dự đoán từ lý thuyết (D).",
    "aiExplanationDetailEn": "Unlike induction, deductive conclusions follow necessarily from true premises without needing further experimental validation of the logic itself.",
    "aiExplanationDetailVi": "Quy nạp (induction) không đảm bảo kết luận đúng 100%, còn suy diễn đảm bảo tính tất yếu logic khi tiền đề đúng.",
    "pollVotes": {
      "A": 6,
      "B": 131,
      "C": 131,
      "D": 131,
      "E": 6
    },
    "comments": []
  },
  {
    "id": "enw-62",
    "number": 62,
    "type": "single",
    "promptEn": "Well-trained researchers can enhance rates and increase conversion and persuasion of key informants.",
    "promptVi": "Well-trained researchers can enhance rates and increase conversion and persuasion of key informants.",
    "options": [
      {
        "id": "A",
        "textEn": "Response",
        "textVi": "Response"
      },
      {
        "id": "B",
        "textEn": "Percentage",
        "textVi": "Percentage"
      },
      {
        "id": "C",
        "textEn": "Question",
        "textVi": "Question"
      },
      {
        "id": "D",
        "textEn": "Questionnaire",
        "textVi": "Questionnaire"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Well-trained interviewers/researchers improve survey response rates.",
    "aiExplanationShortVi": "Nhà nghiên cứu được đào tạo bài bản giúp nâng cao tỷ lệ phản hồi (Response) của người tham gia.",
    "aiExplanationDetailEn": "Skilled researchers build rapport, clarify questions, and minimize refusals.",
    "aiExplanationDetailVi": "Kỹ năng giao tiếp và đặt câu hỏi tốt giúp giảm tỷ lệ từ chối tham gia.",
    "pollVotes": {
      "A": 132,
      "B": 7,
      "C": 7,
      "D": 7
    },
    "comments": []
  },
  {
    "id": "enw-63",
    "number": 63,
    "type": "single",
    "promptEn": "scaling focuses on two objects which the respondents are asked to select one according to some criterion.",
    "promptVi": "scaling focuses on two objects which the respondents are asked to select one according to some criterion.",
    "options": [
      {
        "id": "A",
        "textEn": "Likert",
        "textVi": "Likert"
      },
      {
        "id": "B",
        "textEn": "Ordinal",
        "textVi": "Ordinal"
      },
      {
        "id": "C",
        "textEn": "Paired comparison",
        "textVi": "Paired comparison"
      },
      {
        "id": "D",
        "textEn": "Nominal",
        "textVi": "Nominal"
      }
    ],
    "correctIds": [
      "C"
    ],
    "aiSuggestedIds": [
      "C"
    ],
    "aiExplanationShortEn": "Option C best matches the definition and requirements in the prompt.",
    "aiExplanationShortVi": "Chọn C vì phù hợp nhất với khái niệm và yêu cầu của câu hỏi.",
    "aiExplanationDetailEn": "Selected answer: C (Paired comparison).",
    "aiExplanationDetailVi": "Đáp án được chọn: C (Paired comparison).",
    "pollVotes": {
      "A": 8,
      "B": 8,
      "C": 133,
      "D": 8
    },
    "comments": []
  },
  {
    "id": "enw-64",
    "number": 64,
    "type": "single",
    "promptEn": "Under the spectrum of a/an case study, the researcher concentrates on an issue or concern and as a next step chooses a bounded case study to depict the case. study).",
    "promptVi": "Under the spectrum of a/an case study, the researcher concentrates on an issue or concern and as a next step chooses a bounded case study to depict the case. study).",
    "options": [
      {
        "id": "A",
        "textEn": "Longitudinal",
        "textVi": "Longitudinal"
      },
      {
        "id": "B",
        "textEn": "Attitudinal",
        "textVi": "Attitudinal"
      },
      {
        "id": "C",
        "textEn": "Single instrumental",
        "textVi": "Single instrumental"
      },
      {
        "id": "D",
        "textEn": "Random",
        "textVi": "Random"
      }
    ],
    "correctIds": [
      "C"
    ],
    "aiSuggestedIds": [
      "C"
    ],
    "aiExplanationShortEn": "Option C best matches the definition and requirements in the prompt.",
    "aiExplanationShortVi": "Chọn C vì phù hợp nhất với khái niệm và yêu cầu của câu hỏi.",
    "aiExplanationDetailEn": "Selected answer: C (Single instrumental).",
    "aiExplanationDetailVi": "Đáp án được chọn: C (Single instrumental).",
    "pollVotes": {
      "A": 9,
      "B": 9,
      "C": 134,
      "D": 9
    },
    "comments": []
  },
  {
    "id": "enw-65",
    "number": 65,
    "type": "single",
    "promptEn": "The budget scheduled for research should be considered and, in this vein, if there are limited research resources, more cost-efficient ways of collecting data should be considered, including data collection approaches. Right market research data assist companies in better connecting with their customers and attracting new customers. chi phi nhdt nhd ten dung thöng tin sdn c6.",
    "promptVi": "The budget scheduled for research should be considered and, in this vein, if there are limited research resources, more cost-efficient ways of collecting data should be considered, including data collection approaches. Right market research data assist companies in better connecting with their customers and attracting new customers. chi phi nhdt nhd ten dung thöng tin sdn c6.",
    "options": [
      {
        "id": "A",
        "textEn": "Internal",
        "textVi": "Internal"
      },
      {
        "id": "B",
        "textEn": "External",
        "textVi": "External"
      },
      {
        "id": "C",
        "textEn": "Automated",
        "textVi": "Automated"
      },
      {
        "id": "D",
        "textEn": "Manual",
        "textVi": "Manual"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "Option B best matches the definition and requirements in the prompt.",
    "aiExplanationShortVi": "Chọn B vì phù hợp nhất với khái niệm và yêu cầu của câu hỏi.",
    "aiExplanationDetailEn": "Selected answer: B (External).",
    "aiExplanationDetailVi": "Đáp án được chọn: B (External).",
    "pollVotes": {
      "A": 10,
      "B": 135,
      "C": 10,
      "D": 10
    },
    "comments": []
  },
  {
    "id": "enw-66",
    "number": 66,
    "type": "single",
    "promptEn": "Qualitative researchers are reluctant to generalise the cases from one context to another because the contexts of the various cases are different. If the intention is to generalise, the qualitative researcher should select cases to be considered in the qualitative study.",
    "promptVi": "Qualitative researchers are reluctant to generalise the cases from one context to another because the contexts of the various cases are different. If the intention is to generalise, the qualitative researcher should select cases to be considered in the qualitative study.",
    "options": [
      {
        "id": "A",
        "textEn": "Internal",
        "textVi": "Internal"
      },
      {
        "id": "B",
        "textEn": "Representative",
        "textVi": "Representative"
      },
      {
        "id": "C",
        "textEn": "External",
        "textVi": "External"
      },
      {
        "id": "D",
        "textEn": "Mixed",
        "textVi": "Mixed"
      }
    ],
    "correctIds": [
      "B"
    ],
    "aiSuggestedIds": [
      "B"
    ],
    "aiExplanationShortEn": "Qualitative researchers hesitate to generalize because every context has unique characteristics.",
    "aiExplanationShortVi": "Nhà nghiên cứu định tính ngại khái quát hóa sang bối cảnh khác vì mỗi bối cảnh có đặc thù riêng.",
    "aiExplanationDetailEn": "Qualitative research prioritizes deep contextual understanding (\"thick description\") over statistical generalization.",
    "aiExplanationDetailVi": "Nghiên cứu định tính tập trung hiểu sâu bối cảnh cụ thể hơn là suy rộng thống kê.",
    "pollVotes": {
      "A": 11,
      "B": 136,
      "C": 11,
      "D": 11
    },
    "comments": []
  },
  {
    "id": "enw-67",
    "number": 67,
    "type": "single",
    "promptEn": "A well-developed research instrument can enhance the response rate and reduce the research study. to participate in",
    "promptVi": "A well-developed research instrument can enhance the response rate and reduce the research study. to participate in",
    "options": [
      {
        "id": "A",
        "textEn": "Refusals",
        "textVi": "Refusals"
      },
      {
        "id": "B",
        "textEn": "Willingness",
        "textVi": "Willingness"
      },
      {
        "id": "C",
        "textEn": "Follow-ups",
        "textVi": "Follow-ups"
      },
      {
        "id": "D",
        "textEn": "Suggestions",
        "textVi": "Suggestions"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "A well-developed instrument boosts response rates and reduces refusals.",
    "aiExplanationShortVi": "Công cụ nghiên cứu được thiết kế tốt giúp tăng tỷ lệ phản hồi và giảm sự từ chối (Refusals) tham gia.",
    "aiExplanationDetailEn": "Clear, concise questionnaires reduce respondent fatigue and refusal rates.",
    "aiExplanationDetailVi": "Bảng hỏi rõ ràng, hợp lý giúp người tham gia không ngại trả lời và giảm tỷ lệ từ chối.",
    "pollVotes": {
      "A": 137,
      "B": 12,
      "C": 12,
      "D": 12
    },
    "comments": []
  },
  {
    "id": "enw-68",
    "number": 68,
    "type": "single",
    "promptEn": "\"Audit services focus on the verification of product movement by investigating physical records or performing inventory analysis. Such data are used to measure sales and assess market share and track the performance of new products or services.\" Is the above statement true or false? Kiem t06n kiem tra dö chinh xåc hö sd tåi chinh vd kiem",
    "promptVi": "\"Audit services focus on the verification of product movement by investigating physical records or performing inventory analysis. Such data are used to measure sales and assess market share and track the performance of new products or services.\" Is the above statement true or false? Kiem t06n kiem tra dö chinh xåc hö sd tåi chinh vd kiem",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "True — audit services verify product movement via physical records and inventory.",
    "aiExplanationShortVi": "Đúng (True) — dịch vụ kiểm toán thị trường (audit services) xác minh luồng hàng hóa qua kiểm tra sổ sách và tồn kho thực tế.",
    "aiExplanationDetailEn": "Retail/wholesale audits measure actual sales volume by tracking inventory changes and deliveries.",
    "aiExplanationDetailVi": "Kiểm toán bán lẻ theo dõi lượng hàng nhập, xuất và tồn kho để xác định doanh số thực.",
    "pollVotes": {
      "A": 138,
      "B": 13
    },
    "comments": []
  },
  {
    "id": "enw-69",
    "number": 69,
    "type": "single",
    "promptEn": "The in-depth does not have the restrictions of a group process and in this vein, new streams of and questioning can be developed at any time.",
    "promptVi": "The in-depth does not have the restrictions of a group process and in this vein, new streams of and questioning can be developed at any time.",
    "options": [
      {
        "id": "A",
        "textEn": "Participants",
        "textVi": "Participants"
      },
      {
        "id": "B",
        "textEn": "Advice",
        "textVi": "Advice"
      },
      {
        "id": "C",
        "textEn": "Questionnaires",
        "textVi": "Questionnaires"
      },
      {
        "id": "D",
        "textEn": "Interviews",
        "textVi": "Interviews"
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "In-depth interviews avoid group dynamics and encourage new streams of thought.",
    "aiExplanationShortVi": "Phỏng vấn sâu (Interviews) không bị ràng buộc bởi tâm lý đám đông nên dễ khai thác ý tưởng mới.",
    "aiExplanationDetailEn": "Unlike focus groups, individual interviews prevent peer pressure or dominant voices from biasing answers.",
    "aiExplanationDetailVi": "Không bị ảnh hưởng bởi người khác như thảo luận nhóm, phỏng vấn sâu khơi gợi nhiều góc nhìn riêng.",
    "pollVotes": {
      "A": 14,
      "B": 14,
      "C": 14,
      "D": 139
    },
    "comments": []
  },
  {
    "id": "enw-70",
    "number": 70,
    "type": "single",
    "promptEn": "Which type of scale involves the comparison of different objects? For instance, key informants may be asked to indicate if they prefer Coca Cola or Pepsi.",
    "promptVi": "Which type of scale involves the comparison of different objects? For instance, key informants may be asked to indicate if they prefer Coca Cola or Pepsi.",
    "options": [
      {
        "id": "A",
        "textEn": "Likert",
        "textVi": "Likert"
      },
      {
        "id": "B",
        "textEn": "Semantic differential",
        "textVi": "Semantic differential"
      },
      {
        "id": "C",
        "textEn": "Stapel",
        "textVi": "Stapel"
      },
      {
        "id": "D",
        "textEn": "Nominal",
        "textVi": "Nominal"
      },
      {
        "id": "E",
        "textEn": "Comparative",
        "textVi": "Comparative"
      }
    ],
    "correctIds": [
      "E"
    ],
    "aiSuggestedIds": [
      "E"
    ],
    "aiExplanationShortEn": "Comparative scales compare two or more objects directly (e.g., Coca-Cola vs. Pepsi).",
    "aiExplanationShortVi": "Thang đo so sánh (Comparative) yêu cầu so sánh trực tiếp các đối tượng với nhau (VD: thích Coca hay Pepsi hơn).",
    "aiExplanationDetailEn": "Unlike monadic non-comparative scales (Likert, Stapel, Semantic Differential), comparative scales evaluate items relative to each other.",
    "aiExplanationDetailVi": "Khác với các thang đo độc lập, thang đo so sánh đặt các đối tượng cạnh nhau để đối chiếu.",
    "pollVotes": {
      "A": 15,
      "B": 15,
      "C": 15,
      "D": 15,
      "E": 140
    },
    "comments": []
  },
  {
    "id": "enw-71",
    "number": 71,
    "type": "single",
    "promptEn": "is defined as the process of identifying constructive associations, patterns, and trends emerging from accumulated amounts of collected data stored in repositories, through the adoption of pattern recognition and statistical and mathematical approaches.",
    "promptVi": "is defined as the process of identifying constructive associations, patterns, and trends emerging from accumulated amounts of collected data stored in repositories, through the adoption of pattern recognition and statistical and mathematical approaches.",
    "options": [
      {
        "id": "A",
        "textEn": "Data mining",
        "textVi": "Data mining"
      },
      {
        "id": "B",
        "textEn": "Data reading",
        "textVi": "Data reading"
      },
      {
        "id": "C",
        "textEn": "Data analysis",
        "textVi": "Data analysis"
      },
      {
        "id": "D",
        "textEn": "Data cleaning",
        "textVi": "Data cleaning"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Data mining discovers patterns, associations, and trends in large data repositories.",
    "aiExplanationShortVi": "Khai phá dữ liệu (Data mining) tìm kiếm quy luật, mối liên hệ và xu hướng từ tập dữ liệu lớn.",
    "aiExplanationDetailEn": "Data mining combines pattern recognition, statistics, and machine learning on stored datasets.",
    "aiExplanationDetailVi": "Data mining kết hợp nhận dạng mẫu, thống kê và toán học để rút trích tri thức từ kho dữ liệu.",
    "pollVotes": {
      "A": 141,
      "B": 16,
      "C": 16,
      "D": 16
    },
    "comments": []
  },
  {
    "id": "enw-72",
    "number": 72,
    "type": "single",
    "promptEn": "The general empirical approach in action research includes ______ that is demonstrated in activities such as attending, sensing, and imaging.",
    "promptVi": "The general empirical approach in action research includes ______ that is demonstrated in activities such as attending, sensing, and imaging.",
    "options": [
      {
        "id": "A",
        "textEn": "Decision",
        "textVi": "Decision"
      },
      {
        "id": "B",
        "textEn": "Understanding",
        "textVi": "Understanding"
      },
      {
        "id": "C",
        "textEn": "Judgement",
        "textVi": "Judgement"
      },
      {
        "id": "D",
        "textEn": "Acting",
        "textVi": "Acting"
      },
      {
        "id": "E",
        "textEn": "Experience",
        "textVi": "Experience"
      }
    ],
    "correctIds": [
      "E"
    ],
    "aiSuggestedIds": [
      "E"
    ],
    "aiExplanationShortEn": "Experience is the first level of the general empirical method (attending, sensing, imaging).",
    "aiExplanationShortVi": "Trải nghiệm (Experience) là cấp độ đầu tiên trong phương pháp thực nghiệm tổng quát (quan sát, cảm nhận, hình dung).",
    "aiExplanationDetailEn": "Coghlan & Brannick define four operations: Experience -> Understanding -> Judgement -> Decision/Action.",
    "aiExplanationDetailVi": "Chu trình nhận thức gồm: Trải nghiệm (Experience) -> Hiểu (Understanding) -> Đánh giá (Judgement) -> Quyết định (Decision).",
    "pollVotes": {
      "A": 5,
      "B": 5,
      "C": 5,
      "D": 5,
      "E": 142
    },
    "comments": []
  },
  {
    "id": "enw-73",
    "number": 73,
    "type": "multi",
    "promptEn": "Soundness vs. completeness of a theory of a certain phenomenon.",
    "promptVi": "Soundness vs. completeness of a theory of a certain phenomenon.",
    "options": [
      {
        "id": "A",
        "textEn": "Ideally, a theory should be both sound and complete.",
        "textVi": "Ideally, a theory should be both sound and complete."
      },
      {
        "id": "B",
        "textEn": "A theory for a given phenomenon is complete if all its predictions are possible manifestations of the phenomenon.",
        "textVi": "A theory for a given phenomenon is complete if all its predictions are possible manifestations of the phenomenon."
      },
      {
        "id": "C",
        "textEn": "A theory for a given phenomenon is sound if all its predictions are possible manifestations of the phenomenon.",
        "textVi": "A theory for a given phenomenon is sound if all its predictions are possible manifestations of the phenomenon."
      },
      {
        "id": "D",
        "textEn": "A complete theory for a given phenomenon can predict impossible manifestations.",
        "textVi": "A complete theory for a given phenomenon can predict impossible manifestations."
      },
      {
        "id": "E",
        "textEn": "A theory for a given phenomenon is complete if it predicts",
        "textVi": "A theory for a given phenomenon is complete if it predicts"
      }
    ],
    "correctIds": [
      "A",
      "C"
    ],
    "aiSuggestedIds": [
      "A",
      "C"
    ],
    "aiExplanationShortEn": "A theory should ideally be sound and complete (A); soundness means all predictions are possible manifestations (C).",
    "aiExplanationShortVi": "Lý thuyết lý tưởng cần vừa đúng (sound) vừa đầy đủ (complete) (A); sound nghĩa là mọi dự đoán đều là biểu hiện có thể xảy ra (C).",
    "aiExplanationDetailEn": "Soundness forbids impossible predictions; completeness ensures all real manifestations are predicted.",
    "aiExplanationDetailVi": "Soundness đảm bảo không dự đoán sai; Completeness đảm bảo không bỏ sót hiện tượng thực tế.",
    "pollVotes": {
      "A": 143,
      "B": 6,
      "C": 143,
      "D": 6,
      "E": 6
    },
    "comments": []
  },
  {
    "id": "enw-74",
    "number": 74,
    "type": "single",
    "promptEn": "focuses on the assignment of numbers or other symbols to attributes of objects in concert to specific pre-specified rules.",
    "promptVi": "focuses on the assignment of numbers or other symbols to attributes of objects in concert to specific pre-specified rules.",
    "options": [
      {
        "id": "A",
        "textEn": "Measurement",
        "textVi": "Measurement"
      },
      {
        "id": "B",
        "textEn": "Assessment",
        "textVi": "Assessment"
      },
      {
        "id": "C",
        "textEn": "Evaluation",
        "textVi": "Evaluation"
      },
      {
        "id": "D",
        "textEn": "Scaling",
        "textVi": "Scaling"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "Measurement assigns numbers or symbols to attributes according to pre-specified rules.",
    "aiExplanationShortVi": "Đo lường (Measurement) là việc gán số hoặc ký hiệu cho thuộc tính của đối tượng theo quy tắc định sẵn.",
    "aiExplanationDetailEn": "Measurement operationalizes abstract concepts into observable numerical values.",
    "aiExplanationDetailVi": "Đo lường giúp chuyển các khái niệm trừu tượng thành dữ liệu số theo quy tắc cụ thể.",
    "pollVotes": {
      "A": 144,
      "B": 7,
      "C": 7,
      "D": 7
    },
    "comments": []
  },
  {
    "id": "enw-75",
    "number": 75,
    "type": "single",
    "promptEn": "Chon 1 dåp in Which of the following best describes the nature of a scientific theory? (Choose one)",
    "promptVi": "Chon 1 dåp in Which of the following best describes the nature of a scientific theory? (Choose one)",
    "options": [
      {
        "id": "A",
        "textEn": "Must always be described as a set of mathematical formulae.",
        "textVi": "Must always be described as a set of mathematical formulae."
      },
      {
        "id": "B",
        "textEn": "Is valid if a majority vote of researchers approves it.",
        "textVi": "Is valid if a majority vote of researchers approves it."
      },
      {
        "id": "C",
        "textEn": "Must be stated as an absolute truth. It is guaranteed that it will never be falsified by further experiments.",
        "textVi": "Must be stated as an absolute truth. It is guaranteed that it will never be falsified by further experiments."
      },
      {
        "id": "D",
        "textEn": "Is guaranteed to be unfalsifiable when it is published.",
        "textVi": "Is guaranteed to be unfalsifiable when it is published."
      },
      {
        "id": "E",
        "textEn": "Is valid until further findings disprove it.",
        "textVi": "Is valid until further findings disprove it."
      }
    ],
    "correctIds": [
      "E"
    ],
    "aiSuggestedIds": [
      "E"
    ],
    "aiExplanationShortEn": "A scientific theory remains valid until further empirical findings disprove (falsify) it.",
    "aiExplanationShortVi": "Một lý thuyết khoa học được xem là hợp lệ cho đến khi có phát hiện mới bác bỏ nó.",
    "aiExplanationDetailEn": "Following Popper’s falsifiability principle, scientific theories are testable and never permanently beyond disproof.",
    "aiExplanationDetailVi": "Theo nguyên lý khả nghiệm (falsifiability), lý thuyết khoa học luôn có thể bị kiểm chứng và bác bỏ nếu có bằng chứng mới.",
    "pollVotes": {
      "A": 8,
      "B": 8,
      "C": 8,
      "D": 8,
      "E": 120
    },
    "comments": []
  },
  {
    "id": "enw-76",
    "number": 76,
    "type": "single",
    "promptEn": "Most research papers share all of the following characteristics EXCEPT which one?",
    "promptVi": "Most research papers share all of the following characteristics EXCEPT which one?",
    "options": [
      {
        "id": "A",
        "textEn": "They have considerable length.",
        "textVi": "They have considerable length."
      },
      {
        "id": "B",
        "textEn": "They use sources.",
        "textVi": "They use sources."
      },
      {
        "id": "C",
        "textEn": "They are complex.",
        "textVi": "They are complex."
      },
      {
        "id": "D",
        "textEn": "They are worth 150 pts.",
        "textVi": "They are worth 150 pts."
      }
    ],
    "correctIds": [
      "D"
    ],
    "aiSuggestedIds": [
      "D"
    ],
    "aiExplanationShortEn": "\"Worth 150 pts\" is a course grading rule, not an inherent trait of research papers.",
    "aiExplanationShortVi": "\"Đáng giá 150 điểm\" chỉ là quy định chấm điểm của một môn học cụ thể, không phải đặc điểm chung của bài nghiên cứu.",
    "aiExplanationDetailEn": "Research papers generally share length, complexity, and reliance on external sources.",
    "aiExplanationDetailVi": "Các bài nghiên cứu thường có độ dài đáng kể, tính phức tạp và sử dụng tài liệu tham khảo.",
    "pollVotes": {
      "A": 9,
      "B": 9,
      "C": 9,
      "D": 121
    },
    "comments": []
  },
  {
    "id": "enw-77",
    "number": 77,
    "type": "single",
    "promptEn": "\"Non-respondents may be different from respondents in terms of certain demographics such as demographics, personality, and perceptions. In case that the non-respondents differ significantly from respondents, it means that the sample is significantly biased. Increased response rates usually imply lower rates of non-response bias.\" Is the above statement true or false?",
    "promptVi": "\"Non-respondents may be different from respondents in terms of certain demographics such as demographics, personality, and perceptions. In case that the non-respondents differ significantly from respondents, it means that the sample is significantly biased. Increased response rates usually imply lower rates of non-response bias.\" Is the above statement true or false?",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "True — higher response rates reduce non-response bias.",
    "aiExplanationShortVi": "Đúng (True) — người không phản hồi có thể khác biệt về nhân khẩu học/thái độ; tăng tỷ lệ phản hồi giúp giảm sai số này.",
    "aiExplanationDetailEn": "When non-respondents differ systematically from respondents, sample results become biased.",
    "aiExplanationDetailVi": "Nếu nhóm không trả lời khác biệt lớn với nhóm trả lời, mẫu sẽ bị lệch; tăng tỷ lệ phản hồi giúp khắc phục.",
    "pollVotes": {
      "A": 122,
      "B": 10
    },
    "comments": []
  },
  {
    "id": "enw-78",
    "number": 78,
    "type": "single",
    "promptEn": "In-depth interviews can reveal hidden motivations and are considered one of the most popular data collection approaches in qualitative research.",
    "promptVi": "In-depth interviews can reveal hidden motivations and are considered one of the most popular data collection approaches in qualitative research.",
    "options": [
      {
        "id": "A",
        "textEn": "True",
        "textVi": "True"
      },
      {
        "id": "B",
        "textEn": "False",
        "textVi": "False"
      }
    ],
    "correctIds": [
      "A"
    ],
    "aiSuggestedIds": [
      "A"
    ],
    "aiExplanationShortEn": "True — in-depth interviews are widely used in qualitative research to uncover hidden motives.",
    "aiExplanationShortVi": "Đúng (True) — phỏng vấn sâu giúp khám phá động cơ ẩn giấu và là phương pháp phổ biến trong nghiên cứu định tính.",
    "aiExplanationDetailEn": "Skilled probing during 1-on-1 interviews reveals underlying beliefs and motivations.",
    "aiExplanationDetailVi": "Khai thác sâu trong phỏng vấn 1-1 giúp tìm ra động cơ thực sự của người tham gia.",
    "pollVotes": {
      "A": 123,
      "B": 11
    },
    "comments": []
  },
  {
    "id": "enw-79",
    "number": 79,
    "type": "multi",
    "promptEn": "Consider the following statements about precision and recall of an algorithm. Which are correct? (Choose 3 anwsers)",
    "promptVi": "Consider the following statements about precision and recall of an algorithm. Which are correct? (Choose 3 anwsers)",
    "options": [
      {
        "id": "A",
        "textEn": "Either precision or recall must be equal to one for an approximate algorithm to be acceptable.",
        "textVi": "Either precision or recall must be equal to one for an approximate algorithm to be acceptable."
      },
      {
        "id": "B",
        "textEn": "Precision and recall are equal to one for algorithms computing exact solutions.",
        "textVi": "Precision and recall are equal to one for algorithms computing exact solutions."
      },
      {
        "id": "C",
        "textEn": "Precision is less than one for algorithms that compute false positives.",
        "textVi": "Precision is less than one for algorithms that compute false positives."
      },
      {
        "id": "D",
        "textEn": "If we are given two approximate algorithms for the same problem, they can differ in precision and recall.",
        "textVi": "If we are given two approximate algorithms for the same problem, they can differ in precision and recall."
      },
      {
        "id": "E",
        "textEn": "Recall is less than one for algorithms that produce false negatives.",
        "textVi": "Recall is less than one for algorithms that produce false negatives."
      }
    ],
    "correctIds": [
      "B",
      "C",
      "D"
    ],
    "aiSuggestedIds": [
      "B",
      "C",
      "D"
    ],
    "aiExplanationShortEn": "Exact algorithms have P=1 & R=1 (B); false positives lower precision (C); approximate algorithms vary in P & R (D); false negatives lower recall (E).",
    "aiExplanationShortVi": "Thuật toán chính xác có P=R=1 (B); dương tính giả làm giảm precision (C); thuật toán gần đúng có thể khác nhau về P và R (D).",
    "aiExplanationDetailEn": "Precision = TP / (TP + FP), so FP > 0 makes Precision < 1. Recall = TP / (TP + FN), so FN > 0 makes Recall < 1.",
    "aiExplanationDetailVi": "Precision = TP/(TP+FP) và Recall = TP/(TP+FN). Tùy câu hỏi yêu cầu chọn 3 đáp án, ưu tiên B, C, D (hoặc B, C, E).",
    "pollVotes": {
      "A": 12,
      "B": 124,
      "C": 124,
      "D": 124,
      "E": 12
    },
    "comments": []
  }
];

// 10 unique APA 7 & Citation questions for ENW493C Deck 2 (no duplicates with Deck 1)
const enwDeck2Questions: Question[] = [
  {
    id: 'enw2-1',
    number: 1,
    type: 'single',
    promptEn: 'In APA 7th edition, how is a work with three or more authors cited in-text from the first citation onward?',
    promptVi: 'Theo chuẩn APA 7, tài liệu có từ 3 tác giả trở lên được trích dẫn trong văn bản như thế nào ngay từ lần đầu tiên?',
    options: [
      { id: 'A', textEn: 'List all authors every time', textVi: 'Liệt kê đầy đủ tất cả tác giả ở mọi lần' },
      { id: 'B', textEn: '(FirstAuthor et al., Year)', textVi: '(Họ tác giả đầu et al., Năm)' },
      { id: 'C', textEn: '(FirstAuthor & Others, Year)', textVi: '(Họ tác giả đầu & Others, Năm)' },
      { id: 'D', textEn: '(FirstAuthor, SecondAuthor et al., Year)', textVi: '(Tác giả 1, Tác giả 2 et al., Năm)' },
    ],
    correctIds: ['B'],
    aiSuggestedIds: ['B'],
    aiExplanationShortEn: 'APA 7 shortens 3+ authors to "FirstAuthor et al." starting from the very first citation.',
    aiExplanationShortVi: 'APA 7 rút gọn ngay từ lần đầu thành "Tác giả đầu et al." nếu có từ 3 tác giả trở lên.',
    aiExplanationDetailEn: 'This changed from APA 6 (which listed up to 5 authors on first mention). In APA 7, always use "et al." for 3+ authors.',
    aiExplanationDetailVi: 'Đây là điểm mới của APA 7 so với APA 6 (trước đây liệt kê tối đa 5 tác giả ở lần đầu).',
    pollVotes: { A: 7, B: 144, C: 4, D: 11 },
    comments: [],
  },
  {
    id: 'enw2-2',
    number: 2,
    type: 'single',
    promptEn: 'Which indentation style is required for every entry in an APA 7 References list?',
    promptVi: 'Kiểu thụt lề nào là bắt buộc cho mỗi mục trong danh sách References theo chuẩn APA 7?',
    options: [
      { id: 'A', textEn: 'First-line indent (0.5 inch)', textVi: 'Thụt dòng đầu tiên (0.5 inch)' },
      { id: 'B', textEn: 'Hanging indent (0.5 inch)', textVi: 'Thụt lề treo (Hanging indent 0.5 inch)' },
      { id: 'C', textEn: 'Center-aligned paragraphs', textVi: 'Căn giữa toàn bộ đoạn' },
      { id: 'D', textEn: 'Right-aligned URLs', textVi: 'Căn phải các đường dẫn URL' },
    ],
    correctIds: ['B'],
    aiSuggestedIds: ['B'],
    aiExplanationShortEn: 'APA References use a 0.5-inch hanging indent (first line flush left, subsequent lines indented).',
    aiExplanationShortVi: 'Danh mục tham khảo APA dùng hanging indent 0.5 inch (dòng đầu sát lề trái, các dòng sau thụt vào).',
    aiExplanationDetailEn: 'Hanging indents make author surnames stand out visually when scanning an alphabetical reference list.',
    aiExplanationDetailVi: 'Thụt lề treo giúp họ tác giả nổi bật khi tra cứu theo thứ tự chữ cái.',
    pollVotes: { A: 16, B: 139, C: 2, D: 3 },
    comments: [],
  },
  {
    id: 'enw2-3',
    number: 3,
    type: 'single',
    promptEn: 'When citing a journal article in APA 7 that has a DOI, how should the DOI be formatted?',
    promptVi: 'Khi trích dẫn bài báo khoa học có mã DOI theo chuẩn APA 7, mã DOI được định dạng như thế nào?',
    options: [
      { id: 'A', textEn: 'doi:10.1037/edu0000123', textVi: 'doi:10.1037/edu0000123' },
      { id: 'B', textEn: 'https://doi.org/10.1037/edu0000123', textVi: 'https://doi.org/10.1037/edu0000123' },
      { id: 'C', textEn: 'DOI#10.1037/edu0000123', textVi: 'DOI#10.1037/edu0000123' },
      { id: 'D', textEn: 'Omit the DOI completely', textVi: 'Bỏ hoàn toàn mã DOI' },
    ],
    correctIds: ['B'],
    aiSuggestedIds: ['B'],
    aiExplanationShortEn: 'APA 7 formats DOIs as full clickable https://doi.org/... URLs without a trailing period.',
    aiExplanationShortVi: 'APA 7 yêu cầu định dạng DOI thành URL đầy đủ dạng https://doi.org/... và không có dấu chấm ở cuối.',
    aiExplanationDetailEn: 'Do not write "Retrieved from" before a DOI, and do not end the DOI link with a period.',
    aiExplanationDetailVi: 'Không thêm "Retrieved from" trước DOI và không đặt dấu chấm sau đường link DOI.',
    pollVotes: { A: 24, B: 129, C: 3, D: 5 },
    comments: [],
  },
  {
    id: 'enw2-4',
    number: 4,
    type: 'single',
    promptEn: 'What does "n.d." stand for in an APA citation when a source has no publication date?',
    promptVi: 'Ký hiệu "n.d." trong trích dẫn APA khi nguồn tài liệu không có ngày xuất bản có nghĩa là gì?',
    options: [
      { id: 'A', textEn: 'New data', textVi: 'Dữ liệu mới' },
      { id: 'B', textEn: 'No date', textVi: 'Không có ngày xuất bản (No date)' },
      { id: 'C', textEn: 'Not documented', textVi: 'Chưa được ghi nhận' },
      { id: 'D', textEn: 'Next draft', textVi: 'Bản nháp tiếp theo' },
    ],
    correctIds: ['B'],
    aiSuggestedIds: ['B'],
    aiExplanationShortEn: '"n.d." stands for "no date", e.g., (World Health Organization, n.d.).',
    aiExplanationShortVi: '"n.d." viết tắt của "no date" (không ghi năm xuất bản).',
    aiExplanationDetailEn: 'If a webpage or document lacks a publication year, place (n.d.) in both the in-text citation and reference entry.',
    aiExplanationDetailVi: 'Nếu trang web hoặc tài liệu không có năm xuất bản, dùng (n.d.) ở cả trích dẫn trong bài và danh mục cuối bài.',
    pollVotes: { A: 4, B: 152, C: 6, D: 1 },
    comments: [],
  },
  {
    id: 'enw2-5',
    number: 5,
    type: 'single',
    promptEn: 'In APA 7, how are article titles formatted in the References list?',
    promptVi: 'Trong danh mục References của APA 7, tiêu đề bài báo được viết hoa theo quy tắc nào?',
    options: [
      { id: 'A', textEn: 'Title Case (Capitalize Every Major Word)', textVi: 'Title Case (Viết hoa mọi từ chính)' },
      { id: 'B', textEn: 'Sentence case (only first word, proper nouns, and word after colon)', textVi: 'Sentence case (chỉ viết hoa chữ đầu, danh từ riêng và chữ sau dấu hai chấm)' },
      { id: 'C', textEn: 'ALL CAPS', textVi: 'VIẾT HOA TOÀN BỘ' },
      { id: 'D', textEn: 'all lowercase', textVi: 'viết thường toàn bộ' },
    ],
    correctIds: ['B'],
    aiSuggestedIds: ['B'],
    aiExplanationShortEn: 'Article and book titles in APA References use sentence case, whereas journal names use Title Case and italics.',
    aiExplanationShortVi: 'Tiêu đề bài báo dùng sentence case, còn tên tạp chí viết hoa Title Case và in nghiêng.',
    aiExplanationDetailEn: 'Example: Smith, J. (2024). Academic integrity in the AI era: A review. *Journal of Higher Education*, 12(3), 45–60.',
    aiExplanationDetailVi: 'Ví dụ: Smith, J. (2024). Academic integrity in the AI era: A review. *Journal of Higher Education*, 12(3), 45–60.',
    pollVotes: { A: 31, B: 125, C: 2, D: 1 },
    comments: [],
  },
  {
    id: 'enw2-6',
    number: 6,
    type: 'single',
    promptEn: 'What is a "secondary source" citation (e.g., "as cited in...") used for?',
    promptVi: 'Trích dẫn gián tiếp dạng "as cited in..." (nguồn thứ cấp) được dùng khi nào?',
    options: [
      { id: 'A', textEn: 'When you want to cite a source you read in full', textVi: 'Khi bạn đã đọc toàn bộ tài liệu gốc' },
      { id: 'B', textEn: 'When you refer to an author’s idea mentioned inside another author’s work that you could not access', textVi: 'Khi bạn nhắc tới ý tưởng của tác giả A được trích lại trong bài của tác giả B mà bạn chưa tiếp cận được bản gốc' },
      { id: 'C', textEn: 'When citing a Wikipedia homepage', textVi: 'Khi trích dẫn trang chủ Wikipedia' },
      { id: 'D', textEn: 'When writing the essay title', textVi: 'Khi viết tiêu đề bài luận' },
    ],
    correctIds: ['B'],
    aiSuggestedIds: ['B'],
    aiExplanationShortEn: 'Use secondary citations sparingly when the original work is unavailable; list only the source you actually read in References.',
    aiExplanationShortVi: 'Chỉ dùng khi không tìm được bản gốc; ở danh mục References chỉ liệt kê tài liệu bạn thực sự đã đọc.',
    aiExplanationDetailEn: 'Example in-text: (Bandura, 1977, as cited in Nguyen, 2024). Only Nguyen (2024) appears in the References list.',
    aiExplanationDetailVi: 'Ví dụ trong bài: (Bandura, 1977, as cited in Nguyen, 2024). Cuối bài chỉ ghi Nguyen (2024).',
    pollVotes: { A: 6, B: 137, C: 5, D: 2 },
    comments: [],
  },
  {
    id: 'enw2-7',
    number: 7,
    type: 'single',
    promptEn: 'In APA 7, a direct quotation of ______ words or more must be formatted as a block quote without quotation marks.',
    promptVi: 'Theo chuẩn APA 7, một đoạn trích dẫn trực tiếp dài từ ______ từ trở lên phải trình bày dạng block quote và bỏ dấu ngoặc kép.',
    options: [
      { id: 'A', textEn: '20 words', textVi: '20 từ' },
      { id: 'B', textEn: '40 words', textVi: '40 từ' },
      { id: 'C', textEn: '75 words', textVi: '75 từ' },
      { id: 'D', textEn: '100 words', textVi: '100 từ' },
    ],
    correctIds: ['B'],
    aiSuggestedIds: ['B'],
    aiExplanationShortEn: 'Quotations of 40 words or longer are formatted as indented block quotations without quotation marks.',
    aiExplanationShortVi: 'Trích dẫn từ 40 từ trở lên phải tách đoạn lùi lề (block quote) và không dùng dấu ngoặc kép.',
    aiExplanationDetailEn: 'Indent the entire block 0.5 inch from the left margin and place the citation after the final punctuation mark.',
    aiExplanationDetailVi: 'Cả đoạn block quote lùi vào 0.5 inch từ lề trái và đặt trích dẫn sau dấu chấm kết thúc câu.',
    pollVotes: { A: 14, B: 136, C: 9, D: 3 },
    comments: [],
  },
  {
    id: 'enw2-8',
    number: 8,
    type: 'single',
    promptEn: 'How should two works by the same author published in the same year (e.g., 2024) be distinguished in APA 7?',
    promptVi: 'Làm thế nào để phân biệt hai tài liệu của cùng một tác giả xuất bản trong cùng một năm (VD: 2024) theo APA 7?',
    options: [
      { id: 'A', textEn: 'Add lowercase letters after the year: (Tran, 2024a) and (Tran, 2024b)', textVi: 'Thêm chữ cái thường sau năm: (Tran, 2024a) và (Tran, 2024b)' },
      { id: 'B', textEn: 'Use Roman numerals: (Tran, 2024-I) and (Tran, 2024-II)', textVi: 'Dùng số La Mã: (Tran, 2024-I) và (Tran, 2024-II)' },
      { id: 'C', textEn: 'Write the full month and day in every in-text citation', textVi: 'Ghi cả tháng và ngày ở mọi trích dẫn trong bài' },
      { id: 'D', textEn: 'Cite only one of them', textVi: 'Chỉ được phép trích dẫn một tài liệu' },
    ],
    correctIds: ['A'],
    aiSuggestedIds: ['A'],
    aiExplanationShortEn: 'Assign lowercase letters (a, b, c) alphabetically by title in both the References and in-text citations.',
    aiExplanationShortVi: 'Gắn hậu tố a, b, c theo thứ tự bảng chữ cái của tiêu đề tài liệu.',
    aiExplanationDetailEn: 'Alphabetize the works by their titles (ignoring "A", "An", "The") to determine which is 2024a and which is 2024b.',
    aiExplanationDetailVi: 'Sắp xếp thứ tự a, b dựa theo chữ cái đầu của tiêu đề bài viết trong danh mục References.',
    pollVotes: { A: 145, B: 8, C: 6, D: 1 },
    comments: [],
  },
  {
    id: 'enw2-9',
    number: 9,
    type: 'single',
    promptEn: 'When citing a single work by an organization (e.g., World Health Organization) multiple times, what is allowed after the first citation?',
    promptVi: 'Khi trích dẫn tài liệu của một tổ chức (VD: World Health Organization) nhiều lần, bạn được phép làm gì từ lần thứ hai trở đi?',
    options: [
      { id: 'A', textEn: 'Introduce an abbreviation on first mention, e.g., (World Health Organization [WHO], 2023), then use (WHO, 2023)', textVi: 'Giới thiệu viết tắt ở lần đầu: (World Health Organization [WHO], 2023), các lần sau dùng (WHO, 2023)' },
      { id: 'B', textEn: 'Replace the organization name with "Anon."', textVi: 'Thay tên tổ chức bằng "Anon."' },
      { id: 'C', textEn: 'Omit the year completely', textVi: 'Bỏ luôn năm xuất bản' },
      { id: 'D', textEn: 'Use the CEO’s personal name instead', textVi: 'Dùng tên cá nhân của giám đốc thay thế' },
    ],
    correctIds: ['A'],
    aiSuggestedIds: ['A'],
    aiExplanationShortEn: 'Group authors can be abbreviated after being spelled out with the bracketed abbreviation on first citation.',
    aiExplanationShortVi: 'Tên tổ chức có thể viết tắt từ lần thứ hai sau khi đã chú thích rõ ở lần đầu.',
    aiExplanationDetailEn: 'Note that in the References list, you must still spell out the full organization name without the abbreviation.',
    aiExplanationDetailVi: 'Lưu ý ở danh mục References cuối bài vẫn phải ghi đầy đủ tên tổ chức.',
    pollVotes: { A: 141, B: 3, C: 4, D: 2 },
    comments: [],
  },
  {
    id: 'enw2-10',
    number: 10,
    type: 'single',
    promptEn: 'Which of the following is NOT required in an APA 7 reference entry for a standard printed or online book?',
    promptVi: 'Thông tin nào sau đây KHÔNG còn bắt buộc phải ghi trong mục References của một cuốn sách theo chuẩn APA 7 (so với APA 6)?',
    options: [
      { id: 'A', textEn: 'Author’s surname and initials', textVi: 'Họ và chữ cái đầu tên tác giả' },
      { id: 'B', textEn: 'Publication year', textVi: 'Năm xuất bản' },
      { id: 'C', textEn: 'Publisher city/location (e.g., New York, NY)', textVi: 'Thành phố / địa điểm nhà xuất bản (VD: New York, NY)' },
      { id: 'D', textEn: 'Publisher name', textVi: 'Tên nhà xuất bản' },
    ],
    correctIds: ['C'],
    aiSuggestedIds: ['C'],
    aiExplanationShortEn: 'APA 7 removed the requirement to include the publisher’s geographic location.',
    aiExplanationShortVi: 'APA 7 đã bỏ yêu cầu ghi địa điểm/thành phố của nhà xuất bản.',
    aiExplanationDetailEn: 'In APA 7, simply write the publisher name after the italicized book title, e.g., Creswell, J. W. (2018). *Research design*. SAGE Publications.',
    aiExplanationDetailVi: 'Theo APA 7 chỉ cần ghi tên nhà xuất bản sau tên sách in nghiêng, không cần ghi thành phố.',
    pollVotes: { A: 5, B: 3, C: 138, D: 12 },
    comments: [],
  },
];

export const SUBJECTS: Subject[] = [
  {
    id: 'enw493c',
    code: 'ENW493C',
    name: 'Academic Writing & Research',
    description: 'Kỹ năng viết học thuật, trích dẫn APA 7, tổng hợp tài liệu & liêm chính nghiên cứu.',
    semester: 'SP26',
    accentColor: '#38bdf8',
    decks: [
      {
        id: 'enw493c-sp26-1',
        subjectId: 'enw493c',
        title: 'Ôn tập ENW493C – Tổng hợp từ ảnh (79 câu)',
        semester: 'SP26',
        totalQuestions: enwQuestions.length,
        durationMinutes: 90,
        completedCount: 0,
        lastScore: 8.3,
        questions: enwQuestions,
      },
      {
        id: 'enw493c-sp26-2',
        subjectId: 'enw493c',
        title: 'Ôn tập kì SP26 – Đề 2: APA & Trích dẫn',
        semester: 'SP26',
        totalQuestions: enwDeck2Questions.length,
        durationMinutes: 20,
        completedCount: 4,
        lastScore: 7.5,
        questions: enwDeck2Questions,
      },
    ],
  },
];

// Initial pre-populated progress for ENW493C Đề 1 so the user starts right at "Câu 22 / 30"
// with a realistic mix of answered (right/wrong) and bookmarked questions in the 1–30 grid!
export const INITIAL_ANSWERS_BY_DECK: Record<string, Record<string, string[]>> = {};

export const INITIAL_BOOKMARKS_BY_DECK: Record<string, string[]> = {};
