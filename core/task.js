class Task {
  constructor({ id, namaTugas, mataKuliah, deadline, tingkatKesulitan, bobotNilai, estimasiWaktu }) {
    this.id = id;
    this.namaTugas = namaTugas;
    this.mataKuliah = mataKuliah;
    this.deadline = new Date(deadline);
    this.tingkatKesulitan = tingkatKesulitan;
    this.bobotNilai = bobotNilai;
    this.estimasiWaktu = estimasiWaktu;
    this.skorPrioritas = 0;
  }

  getDaysToDeadline() {
    const today = new Date();
    const diff = this.deadline - today;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days < 0 ? 0 : days;
  }

  hitungSkor({ w1 = 0.5, w2 = 0.2, w3 = 0.3 } = {}) {
    const days = this.getDaysToDeadline();
    const urgency = 1 / (days + 1);

    const difficultyNorm = this.tingkatKesulitan / 5;
    const weightNorm = this.bobotNilai / 5;

    this.skorPrioritas = w1 * urgency + w2 * difficultyNorm + w3 * weightNorm;
    return this.skorPrioritas;
  }
}

module.exports = Task;
