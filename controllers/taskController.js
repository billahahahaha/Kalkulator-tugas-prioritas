const fs = require('fs').promises;
const path = require('path');
const { Task, Student } = require('../models');
const ScheduledTask = require('../core/scheduledTask');

const LOG_PATH = path.join(__dirname, '..', 'logs', 'priority-log.txt');

// pastikan ada satu student dummy
async function getDefaultStudent() {
  let student = await Student.findOne();
  if (!student) {
    student = await Student.create({
      nama: 'Mahasiswa Dummy',
      email: 'dummy@example.com'
    });
  }
  return student;
}

exports.showHome = (req, res) => {
  res.render('home', { title: 'Kalkulator Prioritas Tugas' });
};

exports.showForm = (req, res) => {
  res.render('tasks_form', { title: 'Tambah Tugas' });
};

exports.createTask = async (req, res) => {
  try {
    const student = await getDefaultStudent();

    const {
      namaTugas,
      mataKuliah,
      deadline,
      tingkatKesulitan,
      bobotNilai,
      estimasiWaktu
    } = req.body;

    await Task.create({
      studentId: student.id,
      namaTugas,
      mataKuliah,
      deadline,
      tingkatKesulitan,
      bobotNilai,
      estimasiWaktu,
      status: 'belum'
    });

    res.redirect('/tasks');
  } catch (err) {
    console.error(err);
    res.status(500).send('Gagal menambah tugas');
  }
};

exports.listTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({ order: [['deadline', 'ASC']] });
    res.render('tasks_result', {
      title: 'Daftar Tugas',
      tasks,
      rankedTasks: null
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Gagal mengambil daftar tugas');
  }
};

exports.calculatePriority = async (req, res) => {
  try {
    const tasks = await Task.findAll();

    const scheduled = tasks.map((t) => {
      const st = new ScheduledTask({
        id: t.id,
        namaTugas: t.namaTugas,
        mataKuliah: t.mataKuliah,
        deadline: t.deadline,
        tingkatKesulitan: t.tingkatKesulitan,
        bobotNilai: t.bobotNilai,
        estimasiWaktu: t.estimasiWaktu,
        status: t.status
      });

      const skor = st.hitungSkor();
      return { instance: st, skor };
    });

    scheduled.sort((a, b) => b.skor - a.skor);
    scheduled.forEach((item, index) => {
      item.instance.rank = index + 1;
    });

    // update skor di database (async 1)
    for (const item of scheduled) {
      await Task.update(
        { skorPrioritas: item.instance.skorPrioritas },
        { where: { id: item.instance.id } }
      );
    }

    // tulis log ke file (async 2)
    const logLines = scheduled
      .map((item) => {
        return `${new Date().toISOString()} | ${item.instance.namaTugas} | skor=${item.instance.skorPrioritas.toFixed(
          4
        )} | rank=${item.instance.rank}\n`;
      })
      .join('');

    await fs.appendFile(LOG_PATH, logLines, 'utf8');

    const rankedTasks = scheduled.map((item) => item.instance);

    res.render('tasks_result', {
      title: 'Hasil Prioritas',
      tasks,
      rankedTasks
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Gagal menghitung prioritas');
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await Task.destroy({ where: { id } });
    res.redirect('/tasks');
  } catch (err) {
    console.error(err);
    res.status(500).send('Gagal menghapus tugas');
  }
};
