const express = require('express');
const router = express.Router();

const questions = [
    {
        id: 1,
        text: "რა არის საქართველოს დედაქალაქი?",
        options: ["ბათუმი", "ქუთაისი", "თბილისი", "რუსთავი"],
        correctAnswerIndex: 2
    },
    {
        id: 2,
        text: "რამდენი კონტინენტია მსოფლიოში?",
        options: ["5", "6", "7", "8"],
        correctAnswerIndex: 2
    },
    {
        id: 3,
        text: "რომელი არის პროგრამირების ენა?",
        options: ["HTML", "CSS", "JavaScript", "Photoshop"],
        correctAnswerIndex: 2
    }
];
router.get('/', (req, res) => {
    res.render('index', { questions });
});
router.post('/submit', (req, res) => {
    let score = 0;

    questions.forEach(q => {
        const userAnswer = req.body['q' + q.id];

        if (parseInt(userAnswer) === q.correctAnswerIndex) {
            score++;
        }
    });

    res.render('result', {
        score,
        total: questions.length
    });
});