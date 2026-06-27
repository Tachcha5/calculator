const express = require("express")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())


//บวก
app.get("/add", (req, res) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)

    res.json({
        result: a + b
    })
})

//ลบ
app.get("/subtract", (req, res) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)

    res.json({
        result: a - b
    })
})

//คูณ
app.get("/multiply", (req, res) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)

    res.json({
        result: a * b
    })
})

//หาร
app.get("/divide", (req, res) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)

    if(b === 0){
        return res.json({
            error: "Cannot divide by zero"
        })
    }

    res.json({
        result: a / b
    })
})

app.listen(3000, () => {
    console.log("server starts sucessfully")
})