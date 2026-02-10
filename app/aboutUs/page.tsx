import Header from '../header/index'
import Footer from '../footer/index'
import Block1 from './Block1/index';
import Block2 from './Block2/index';
import Block3 from './Block3/index';
import Block4 from './Block4/index';
import Block5 from './Block5/index';


export default function Menu() {
    return(
        <>
            <Header/>
            <Block1/>
            <Block2/>
            <Block3/>
            <Block4/>
            <Block5/>
            <Footer/>
        </>
    );
}