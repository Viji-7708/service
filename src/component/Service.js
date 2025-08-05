import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import serv from '../css/service.module.css'
import img1 from '../images/of1.png';
import img2 from '../images/of2.png';
import img3 from '../images/of3.png';
import img4 from '../images/of4.png';
import imagearrow1 from '../images/is13.png';
import imagearrow from '../images/is1.png';
import plus from '../images/is2.png';
import personimage from '../images/tm3.1.jpg';
import personimage1 from '../images/tm3.2.jpg';
import quoteicon from '../images/qt2.png';
import rightarrow from '../images/is8.png';
import imagedot from '../images/is9.png';
import anim from '../images/is10.png';
import dynamicimg from '../images/is4 (1).png';
import slidecircle from '../images/is3.png';
const mobile = [
    { img: img1, head: "Mobile App & Web Development", pragrap: 'In nec libero luctus, aliquet turpis at, vehicula nisi. Cras eget mauris in nisl tempus lobortis. Nunc in nisi sapien. Suspendisse finibus dolor et pharetra porta.', simpletext: 'READ MORE' },
    { img: img2, head: "UI/UX Design From Professionals", pragrap: ' Animation In nec libero luctus, aliquet turpis at, vehicula nisi. Cras eget mauris in nisl tempus lobortis. Nunc in nisi sapien. Suspendisse finibus dolor et pharetra porta.', simpletext: 'READ MORE' },
    { img: img3, head: "Branding & Illustration Design", pragrap: ' Animation In nec libero luctus, aliquet turpis at, vehicula nisi. Cras eget mauris in nisl tempus lobortis. Nunc in nisi sapien. Suspendisse finibus dolor et pharetra porta.', simpletext: 'READ MORE' },
    { img: img4, head: "Product & 3D Animation", pragrap: ' AnimationIn nec libero luctus, aliquet turpis at, vehicula nisi. Cras eget mauris in nisl tempus lobortis. Nunc in nisi sapien. Suspendisse finibus dolor et pharetra porta.', simpletext: 'READ MORE' },



];
const card = [
    { head1: "STANDARD PACK", daler: "$", permonth: "permonth", list1: 'Up to 100 keyphrases otimized', list2: 'Custom dashboards: 4', list3: 'Digital marketing expert', list4: 'Content, and link monitoring', list5: 'Upload your document', buttonstart: 'get started' },
    { head1: "STANDARD PACK", daler: "$", permonth: "permonth", list1: 'Up to 100 keyphrases otimized', list2: 'Custom dashboards: 4', list3: 'Digital marketing expert', list4: 'Content, and link monitoring', list5: 'Upload your document', buttonstart: 'get started' },
    { head1: "STANDARD PACK", daler: "$", permonth: "permonth", list1: 'Up to 100 keyphrases otimized', list2: 'Custom dashboards: 4', list3: 'Digital marketing expert', list4: 'Content, and link monitoring', list5: 'Upload your document', buttonstart: 'get started' },
];
const Service = () => {
    return (
        <div className={serv.servicepage}>
            <div style={{ position: 'relative', overflow: 'hidden', padding: "5px 0", zIndex: '1' }}>
                <div className={serv.imagearrowleftdiv}>
                    < img src={imagearrow} className={serv.imageleftarrow} />
                </div>
                <div className={serv.plusimg}>
                    <img src={plus} />
                </div>
                <Container >
                    <Row >
                        <Col md={10}>
                            <button className={serv.offerbutton}>WHAT WE OFFER</button>
                            <div className={serv.sectioncontainer}>
                                <h1 className={serv.servicebusiness}>Unlock Revenue Grow<br /> for your Business</h1>
                            </div>
                        </Col>
                        <Col md={2}>
                            <button className={serv.see}>
                                SEE ALL
                                <span style={{ marginLeft: '22px' }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                        className="bi bi-arrow-right" viewBox="0 0 16 16">
                                        <path fillRule="evenodd"
                                            d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 
                                        .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 
                                        8.5H1.5A.5.5 0 0 1 1 8" />
                                    </svg>
                                </span>
                            </button>
                        </Col>
                    </Row>
                    <hr style={{ border: '1px solid gray' }} />
                </Container>
            </div>
            {/* Unlock Revenue Grow for you Business */}
            <div className={serv.roatedplus} style={{
                position: 'relative', zIndex: '1', overflow: 'hidden',
                padding: "15px 0 10px"
            }}>
                <div className={serv.dynamic}>
                    <img src={dynamicimg} />
                </div>
                 <div className={serv.slidecircleleft}>
                    <img src={slidecircle} />
                </div>
                <Container >
                    {mobile.map((item, index) => (
                        <>
                            <Row key={index} className={serv.rowpage} style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', padding: "30px 0", }}>
                                <Col md={3}>
                                    <img
                                        src={item.img}
                                        alt={`item-${index}`}
                                        className={serv.circleimg}
                                    />
                                </Col>
                                <Col md={3}><h2 style={{ color: 'white', fontFamily: " 'Crimson Text', serif", fontWeight:'700' }} className={serv.head}>{item.head}</h2></Col>
                                <Col md={4} style={{ fontFamily: 'Inter', fontSize: "18px", lineHeight: " 1.667" }}>
                                    <p style={{ color: '#e8dedeff',fontSize:'18PX' }}>{item.pragrap}</p>
                                </Col>
                                <Col md={2}>
                                    <button className={serv.readmore}>{item.simpletext}</button>
                                </Col>
                            </Row>
                            <hr style={{ border: '1px solid gray' }} />
                        </>
                    ))}
                </Container>
            </div>
            {/* Our Experiences Team */}
            <div style={{
                position: 'relative', overflow: 'hidden', padding: "80px 0"
            }}>
                <div className={serv.rightarrowdiv}>
                    <img src={rightarrow} />
                </div>
                <Container>
                    <div style={{ textAlign: "center" }}>
                        <button className={serv.members}>
                            our Team members
                        </button>
                        <h2 className={serv.titlehead}>Our Experiences Team</h2>
                    </div>
                    <div style={{marginTop:'5%'}}>
                        <Row>
                            <Col md={6} style={{ display: 'flex', justifyContent: 'center' }}>
                                <div className={serv.personcard}>
                                    <div className={serv.persondiv}>
                                        <img src={personimage} className={serv.personimg} />
                                        <div className={serv.teamicon}>
                                            <a href="#"><i class="fab fa-facebook"></i></a>
                                            <a href="#" style={{ marginLeft: "40%" }}><i class="fab fa-twitter"></i></a>
                                            <a href="#"><i class="fab fa-youtube"></i></a>
                                        </div>
                                    </div>
                                    <div className={serv.personitro}>
                                        <h3>
                                            <a >Rachana Sheth</a>
                                        </h3>
                                        <span>Full Stock Developer</span>
                                    </div>
                                </div>
                            </Col>
                            <Col md={6} style={{ display: 'flex', justifyContent: 'center' }}>
                                <div className={serv.personcard}>
                                    <div className={serv.persondiv}>
                                        <img src={personimage1} className={serv.personimg} />
                                        <div className={serv.teamicon}>
                                            <a href="#"><i class="fab fa-facebook"></i></a>
                                            <a href="#" style={{ marginLeft: "40%" }}><i class="fab fa-twitter"></i></a>
                                            <a href="#"><i class="fab fa-youtube"></i></a>
                                        </div>
                                    </div>
                                    <div className={serv.personitro}>
                                        <h3>
                                            <a >John smithson</a>
                                        </h3>
                                        <span>web Developer</span>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                    <Row className={serv.iborderdivbottom}>

                        < Col className={serv.leftborder} md={10} >
                            <div className={serv.redline}></div>
                        </Col>
                        <Col className={serv.arrow} md={2}>
                            <div className={serv.arrowbutton} >
                                <i class="fas fa-arrow-left"></i>
                            </div>
                            <div className={serv.arrowbutton}>
                                <i class="fas fa-arrow-right"></i>
                            </div>
                        </Col>
                    </Row>


                </Container>


                <div className={serv.imagearrowleftdiv1}>
                    < img src={imagedot} className={serv.imageleftarrow1} />
                </div>
            </div>
            {/* Choose Your Pricing Plan */}
            <div className={serv.groupimg}>
                <div className={serv.imageanim}>
                    < img src={anim} />
                </div>
                <Container style={{ paddingTop: '12%' }}>
                    <Row>
                        <Col md={6}>
                            <button className={serv.offerbutton}>BEST PRICING PLAN</button>
                            <div className={serv.sectioncontainer}>
                                <h1 className={serv.servicebusiness}>Choose Your<br />Pricing Plan</h1>
                            </div>
                        </Col>
                        <Col md={6}>
                            <p style={{ color: 'white' }}>In nec libero luctus, aliquet turpis at, vehicula nisi. Cras eget
                                mauris in nisl tempus lobortis. Nunc in nisi sapien. Suspendisse
                                finibus dolor et pharetra porta.
                            </p>
                        </Col>
                    </Row>
                </Container>
                <Container>
                    <Row>
                        {card.map((item1, index) => (
                            <>
                                <Col md={4} sm={12} xxl={4}>
                                    <div className={serv.cardredcontainer}>
                                        <div className={serv.cardContainer}>
                                            <div className={serv.cornerangle}></div>
                                            <h2 className={serv.cardTitle}>{item1.head1}</h2>
                                            <div className={serv.priceTag}>
                                                <h3><sub>{item1.daler}</sub>280.00 <span>{item1.permonth}</span></h3>
                                            </div>
                                            <ul className={serv.featuresList}>
                                                <li>{item1.list1}</li>
                                                <li>{item1.list2}</li>
                                                <li>{item1.list3}</li>
                                                <li>{item1.list4}</li>
                                                <li>{item1.list5}</li>
                                            </ul>
                                            <div className={serv.Startbtn}>
                                                <a href="#">{item1.buttonstart}</a>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            </>
                        ))}
                    </Row>
                </Container>
            </div>
            {/* What Our Clients Say About Us */}
            <div style={{
                position: 'relative', maxWidth: "190%",
                padding: "130px 0"
            }}>
                <div className={serv.imagearrowleftyellow}>
                    < img src={imagearrow1} />
                </div>
                <Container style={{ margin:'auto'}}>
                    <div className={serv.teamdiv}>
                        <div style={{textAlign:'center'}}>
                            <button className={serv.members}>
                                Testimonials
                            </button>
                            <h2 className={serv.titlehead} >What Our Clients Say<br/> About Us</h2>
                        </div>
                        <div className={serv.a}>
                            <div className={serv.circleborder}></div>
                            <div className={serv.teamcard}>
                                <div>
                                    <p className={serv.quoteText}>
                                        “Cras eget mauris in nisl tempus lobortis. Nunc in nisi sapien turpis.
                                        Suspendisse finibus dolor et pharetra porta. Sed quam elit, lacinia vitae mi
                                        quis, ullamcorper imperdiet dolor. Ut imperdiet turpis nulla”
                                    </p>
                                    <img src={quoteicon} alt="quote" className={serv.quoteicon} />
                                </div>
                                <div class="author">
                                    <p className={serv.name}>KRISTIN WATSON</p>
                                    <p className={serv.title}>CEO OF (ZLITEMES)</p>
                                </div>
                                <div className={serv.testimonialImage}>
                                    <img src={personimage} alt="Kristin Watson" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </div>
    );
};
export default Service;
