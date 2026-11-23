const xpress=require('express');
const app=xpress();
app.use(xpress.json());
const port=3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
//router middleware
const router=require('./router');
app.use('/api',router);

//