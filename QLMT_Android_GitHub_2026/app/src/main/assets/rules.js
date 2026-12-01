const GROUPS={1:'Sử dụng trái phép chất ma túy',2:'Nghiện ma túy',3:'Sau cai nghiện'};
const RULES=[
['u1',1,'Xác minh cư trú','Kết quả xét nghiệm dương tính','hours',24,'NĐ 163, Đ.58.1','Ngoại lệ địa bàn khó đi: rà soát riêng, tối đa 48 giờ kể từ phát hiện.'],
['u2',1,'Ra quyết định quản lý (cư trú tại địa phương)','Nhận kết quả dương tính','hours',24,'Luật 120, Đ.24.4a','Chỉ khi đủ điều kiện; không dùng cho mọi ca dương tính.'],
['u3',1,'Ra quyết định quản lý (nhận thông báo)','Nhận thông báo hành vi','hours',24,'NĐ 163, Đ.59.1','Đối chiếu Điều 55 và thẩm quyền.'],
['u4',1,'Rà soát hết thời hạn quản lý','Ngày ra quyết định quản lý','months',12,'Luật 120, Đ.24.2','Không tự chấm dứt; kiểm tra quyết định mới, dừng, tạm đình chỉ.'],
['u5',1,'Kiểm tra cư trú trong tháng','Ngày kiểm tra gần nhất hoặc ngày bắt đầu','months',1,'NĐ 163, Đ.61','Mốc nhắc nội bộ; quy định ít nhất 01 lần mỗi tháng. Tạo kỳ tiếp theo thủ công.'],
['u6',1,'Quyết định quản lý mới nếu đủ điều kiện','Phát hiện hoặc nhận thông báo sử dụng tiếp','hours',24,'NĐ 163, Đ.59.1','Không áp dụng nếu thuộc trường hợp dừng theo Đ.24.5 Luật.'],
['n1',2,'Cơ sở y tế cử cán bộ (địa điểm thống nhất)','Cơ sở y tế nhận hồ sơ','hours',24,'NĐ 166, Đ.6','Chỉ cho trường hợp xác định nghiện tại địa điểm thống nhất. Không phải hạn kết luận nghiện.'],
['n2',2,'Kiểm tra hồ sơ và quyết định cai nghiện tự nguyện','Tiếp nhận đăng ký cai nghiện tự nguyện','hours',24,'NĐ 163, Đ.91.1','Đối chiếu tính hợp lệ của hồ sơ.'],
['n3',2,'Rà soát hoàn thành cai nghiện lần đầu','Ngày bắt đầu tính theo hồ sơ cai nghiện','months',24,'Luật 120, Đ.29.1','Không áp dụng tự động cho điều trị thay thế hoặc trường hợp chuyển tiếp, gián đoạn.'],
['n4',2,'Rà soát hoàn thành cai nghiện từ lần thứ hai','Ngày bắt đầu tính theo hồ sơ cai nghiện','months',36,'Luật 120, Đ.29.1','Không áp dụng tự động cho điều trị thay thế hoặc trường hợp chuyển tiếp, gián đoạn.'],
['n5',2,'Lập hồ sơ đề nghị cai nghiện bắt buộc','Phát hiện thuộc trường hợp luật định','workdays',1,'NĐ 163, Đ.100.1 hoặc Đ.103.1','Đối chiếu điều kiện, độ tuổi, ngày nghỉ và thẩm quyền; chỉ nhắc thủ công.'],
['s1',3,'Gửi văn bản đề nghị quản lý sau cai','Nhận thông báo thời gian hoàn thành cai nghiện','workdays',2,'NĐ 163, Đ.134.1','Hạn gửi đề nghị của Trưởng CA cấp xã, không phải hạn ký quyết định của Chủ tịch UBND.'],
['s2',3,'Rà soát hoàn thành quản lý sau cai 01 năm','Ngày hoàn thành cai nghiện hoặc chấp hành xong quyết định','months',12,'Luật 120, Đ.42.1','Tự nguyện, hoàn thành điều trị thay thế, hoặc diện từ đủ 12 đến dưới 18 tuổi chấp hành xong quyết định bắt buộc.'],
['s3',3,'Rà soát hoàn thành quản lý sau cai 02 năm','Ngày chấp hành xong quyết định','months',24,'Luật 120, Đ.42.2','Áp dụng sau biện pháp xử lý hành chính đưa đi cai nghiện bắt buộc.'],
['s4',3,'Thông báo khi thay đổi nơi cư trú','Thời điểm chuyển khỏi địa phương','hours',24,'NĐ 163, Đ.136.1b','Chỉ mô phỏng mốc thủ tục; không thu thập địa chỉ.']
];
function addMonths(d,n){const r=new Date(d);const day=r.getDate();r.setDate(1);r.setMonth(r.getMonth()+n);r.setDate(Math.min(day,new Date(r.getFullYear(),r.getMonth()+1,0).getDate()));return r;}
function calc(rule,start){const d=new Date(start);if(!Number.isFinite(+d))return null;if(rule[4]==='hours')return new Date(+d+rule[5]*3600000);if(rule[4]==='months'){const r=addMonths(d,rule[5]);r.setHours(23,59,59,999);return r;}return null;}
function status(t,now=new Date()){if(t.done)return 'done';if(!t.due)return 'check';const ms=+new Date(t.due)-+now;if(ms<0)return 'late';if(ms<=86400000)return 'today';if(ms<=7*86400000)return 'soon';return 'ok';}
if(typeof module!=='undefined')module.exports={RULES,addMonths,calc,status};
