const Task = require('./task');

class ScheduledTask extends Task {
  constructor(props) {
    super(props);
    this.rank = props.rank || null;
    this.status = props.status || 'belum';
  }

  hitungSkor(options) {
    const skor = super.hitungSkor(options);
    const now = new Date();
    if (this.deadline < now) {
      return skor * 0.5; // penalti kalau lewat deadline
    }
    return skor;
  }
}

module.exports = ScheduledTask;
