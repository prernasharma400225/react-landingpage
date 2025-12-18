const topNav=()=> {
    var img = React.createElement('img',
    {
        src: './logo.jpg',
        alt: 'image',
        style: {
            borderRadius: '50%',
            width: '30px',
            height: '30px'
        }
    });

    var nav = React.createElement(
    'nav',
    {
        style: { display: 'flex', gap: '15px' ,color:'rgba(36, 36, 35, 1)'}

    },
    React.createElement('span', null, 'About'),
    React.createElement('span', null, 'Portfolio'),
    React.createElement('span', null, 'Services'),
    React.createElement('span', null, 'Blog')
    );

    var h1 = React.createElement('h4',
        {
            style:{
                textDecoration:'underline',
                fontWeight:500,
                fontSize:'15px'
            }
        }, 'Book A Call')
    var navbar = React.createElement('div',{
        style: {
            width:'40%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            
        }
        }, img,
        nav);

        var div = React.createElement('div',
        {
            style: {
            width:'100%',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'system-ui',
            fontWeight:'700',fontSize:'15px'
        },
        },navbar,
        h1
    )
    return div;
};
export default topNav;