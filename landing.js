const landing = ()=> {
   
    var img = React.createElement('img',
    {
        src: './model0-r0.png',
        alt: 'image',
        style: {
            
          
        }
    });

//
    let plus = React.createElement('sup',null,'+')
    let text = React.createElement(
    'div',{
        style:{
            fontWeight:'400',
            color:'rgba(36, 36, 35, 1)'
        }
    },plus,'200'
    );
    let pr = React.createElement(
    'div',
    {
        style:{
            fontSize:'1rem',
            color:'rgba(36, 36, 35, 1)'
        }
    },'Project completed'
    );
    let text1 = React.createElement(
    'div',
    {
        style:{
            // backgroundColor: 'red',
            display:'flex',
            flexDirection:'column',
            color:'black',
            fontSize:'2.5rem',
            fontFamily:'system-ui',
            fontWeight:'300',
            marginTop:'2rem'
        }
    },
    text,pr
    );

 //
    let plus1 = React.createElement('sup',null,'+')
    let text11 = React.createElement(
    'div',{
        style:{
            fontWeight:'400',
            color:'rgba(36, 36, 35, 1)'
        }
    },plus1,'50'
    );
    let pr1 = React.createElement(
    'div',
    {
        style:{
            fontSize:'1rem',
            color:'rgba(36, 36, 35, 1)'
        }
    },'Startup raised'
    );
    let text12 = React.createElement(
    'div',
    {
        style:{
            // backgroundColor: 'red',
            display:'flex',
            flexDirection:'column',
            color:'black',
            fontSize:'2.5rem',
            fontFamily:'system-ui',
            fontWeight:'300',
            marginTop:'2rem'
        }
    },
    text11,pr1
    );
    let textss = React.createElement('div',
        {
            style:{
                display:'flex',
                gap:'3rem'
            }
        }, text1, text12);

//
    let h1 = React.createElement('h1', {
        style:{
            fontFamily:'system-ui',
            fontSize:'8rem',
            fontWeight:'300',
            color:'black',
            color:'rgba(45, 45, 45, 1)'
        }
    },"Hello")
    
    let p = React.createElement('p',{
        style:{
            fontSize:'0.7rem'
        }
    },
    "--It's D.Nona adesign wizerd");
    //
    var middle = React.createElement('div', {
        style:{
            fontFamily:'system-ui',
            lineHeight:'0px'
        }
    },h1,p);


    let p1 = React.createElement('p',{
        style:{
            fontSize:'0.7rem',
            fontFamily:'system-ui',
            fontSize:'10px'
        }
    },
    "Scroll down");



    //
    var down = React.createElement('div', {
        style:{
            display:'flex',
            flexDirection:'column',
            gap:'10px',
            justifyContent:'space-between'
        }
    },textss,middle,p1);

   
//
    var bottom = React.createElement('div', {
        style:{
            display:'flex',
            gap:'10px',
            justifyContent:'space-between',
            color:'rgba(56, 56, 55, 1)'
        }
    },down,img);

    return React.createElement(
        'div',
        {id:'land'},
      bottom
    );
};
export default landing;