function formatDateTime(str){
  //ia un string de tipul yyyy-mm-ddThh:mm:ss.msZ
  const [date, time] = str.toISOString().split('T');
  return date + ', ' + time.split('.')[0];
}

module.exports = {formatDateTime}