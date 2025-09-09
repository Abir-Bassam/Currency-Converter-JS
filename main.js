const apiKey = '9b006a3b872190b7fefa26a2';  // مفتاح الـ API من ExchangeRate-API
const apiUrl = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/ILS`;

async function convertCurrency() {
    const amount = document.getElementById("amount").value;
    const currency = document.getElementById("currency").value;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        // تحقق من نجاح استجابة الـ API
        if (data.result === "success") {
            // التأكد من أن العملة المطلوبة موجودة في البيانات
            const rate = data.conversion_rates[currency];

            // تحقق من وجود معدل التحويل
            if (rate) {
                // حساب المبلغ المحول
                const convertedAmount = (amount * rate).toFixed(2);
                // عرض النتيجة
                document.getElementById("result").textContent = `${convertedAmount} ${currency}`;
            } else {
                alert('There is no conversion rate for this currency');
            }
        } else {
            console.error('Error with API response:', data.error);
            alert('An error occurred in retrieving conversion data');
        }
    } catch (error) {
        console.error("Error fetching data:", error);
        alert('An error occurred while fetching the data');
    }
}
