
import React from 'react'
import pic1 from '../picture/pic1.webp';
import pic4 from '../picture/pic4.webp';
import pic5 from '../picture/pic5.webp';
import pic6 from '../picture/pic6.webp';
import pic8 from '../picture/pic8.webp'
import icon1 from '../picture/icon1.png';
import icon2 from '../picture/icon2.png';
import icon3 from '../picture/icon3.png';
import icon4 from '../picture/icon4.png';
import pic from '../picture/pic.png'
import './Aboutstyle.css';
function Aboutme() {
    return (
        <div>
            {/* First Container  */}
            <div className="container-fluid">
                <div className="row">
                    <div className='col-sm-12 col-md-6 col-lg-6'>
                        <img className='pt-5 pic' src={pic1} />
                    </div>

                    <div className='col-sm-12 col-md-6 col-lg-6'>
                        <h1 className=' ps-5  Well'>About Me</h1>
                        <p className='ps-2 dolor'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                            labore et dolore magna aliqua. Sem viverra aliquet eget sit amet. In eu mi bibendum neque egestas
                            congue quisque. Metus vulputate eu scelerisque felis imperdiet proin. Quis commodo odio aenean sed.
                            Lorem mollis aliquam ut porttitor leo a. Consectetur purus ut faucibus pulvinar elementum. At
                            risus viverra adipiscing at in. Felis bibendum ut tristique et. Risus nullam eget felis eget
                            nunc lobortis mattis. In fermentum et sollicitudin ac orci phasellus egestas tellus. Cursus
                            vitae congue mauris rhoncus aenean. Amet est placerat in egestas. Praesent tristique magna
                            sit amet purus gravida.</p>
                    </div>
                </div>
            </div>
            <div className="container-fluid">
                <div className="row">
                    <div className='col-sm-12 col-md-6 col-lg-6' >
                        <p className='sit'>  Lectus sit amet est placerat in. Etiam dignissim diam quis enim lobortis scelerisque fermentum dui. Non curabitur gravida
                            arcu ac tortor dignissim convallis aenean. Bibendum at varius vel pharetra vel turpis. Molestie ac feugiat sed lectus vestibulum
                            mattis ullamcorper velit. Consectetur libero id faucibus nisl tincidunt eget nullam non nisi. Phasellus egestas tellus rutrum
                            tellus. Cursus metus aliquam eleifend mi in nulla posuere. Interdum varius sit amet mattis vulputate enim. Neque vitae tempus
                            quam pellentesque nec nam aliquam sem et. Aenean euismod elementum nisi quis eleifend quam. Nunc sed velit dignissim sodales.
                            Morbi tincidunt ornare massa eget egestas purus. Eu non diam phasellus vestibulum lorem sed risus. Porttitor eget dolor morbi
                            non. Scelerisque in dictum non consectetur. Ut enim blandit volutpat maecenas volutpat. Dictum at tempor commodo ullamcorper a
                            lacus vestibulum sed arcu. Amet risus nullam eget felis eget. Sem nulla pharetra diam sit amet nisl suscipit adipiscing.

                            Id consectetur purus ut faucibus pulvinar elementum integer enim. Et netus et malesuada fames ac. Eros donec ac odio tempor orc
                            eu tincidunt tortor aliquam nulla facilisi cras. Ac turpis egestas maecenas pharetra. Volutpat blandit aliquam etiam erat velit.</p>
                    </div>
                     
                     <div className='col-sm-12 col-md-6'>
                        <div >
                            <img className='duble' src={pic}/>
                        </div>
                     </div>
                </div>
            </div>


            <div className="container-flid call">
                <h1 className='Follow'>Follow me on <br /> instagram</h1>
                <a className='insta' href="https://www.instagram.com/" target='_blank'>@ArtStido</a>
                <div className="row">
                    <div className='col-sm-12 col-md-12 col-lg-12'>
                        <div className='purs'>
                            <a href="https://www.instagram.com/" target='_blank'> <img src={icon1} /></a>
                            <a href='https://www.facebook.com/help/668969529866328/'><img src={icon2} /></a>
                            <a href="https://www.pinterest.com/ideas/image-grid-layout/960126699337/?utm_source=chatgpt.com"><img src={icon3} /></a>
                            <a href="https://en.wikipedia.org/wiki/TikTok?utm_source=chatgpt.com"> <img src={icon4} /></a>
                        </div>
                    </div>
                </div>
            </div>


            <div className="container-fluid">
                <div className="row g-0 pt-5">

                    <div className='col-sm-12 col-md-3 col-lg-3'>
                        <img className='img-fluid int' src={pic4} alt="" />
                    </div>

                    <div className='col-sm-12 col-md-3 col-lg-3'>
                        <img className='img-fluid int' src={pic5} alt="" />
                    </div>

                    <div className='col-sm-12 col-md-3 col-lg-3'>
                        <img className='img-fluid int' src={pic6} alt="" />
                    </div>

                    <div className='col-sm-12 col-md-3 col-lg-3'>
                        <img className='img-fluid int' src={pic8} />
                    </div>
                </div>
            </div>



            <div className="container-fluid black">
                <div className="row">
                    <div className='col-sm-12 col-md-4 col-lg-4'>
                        <ul className='main'>
                            <li>Main</li>
                            <li>About</li>
                            <li>Offer</li>
                            <li>Blog</li>
                            <li>Contact</li>
                        </ul>
                    </div>

                    <div className='col-sm-12 col-md-4 col-lg-4'>
                        <h2 className='amet'>Art Studio</h2>
                    </div>

                    <div className='col-sm-12 col-md-4 col-lg-4'>
                        <p className='orrr'>Art Studio</p>
                        <p className='orrrr'>artstudio@gmail.com</p>
                    </div>
                </div>

                <h5 className='bulider'>A website created in the Web <span className='Way'> Wave</span> website builder.</h5>
            </div>
        </div>
    )
}

export default Aboutme