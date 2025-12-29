var timer
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});
function skwizCircle() {
    var xScale = 1;
    var yScale = 1;

    var prevX = 0;
    var prevY = 0;
    window.addEventListener('mousemove', function (dets) {
        clearTimeout(timer);

        xScale = gsap.utils.clamp(.8, 1.2, dets.clientX - prevX)
        yScale = gsap.utils.clamp(.8, 1.2, dets.clientY - prevY)

        prevX = dets.clientX
        prevY = dets.clientY;



        followCursor(xScale, yScale)

        timer = setTimeout(() => {
            document.querySelector('#minCircle').style.transform = `translate(${dets.clientX}px,${dets.clientY}px) scale(1,1)`
        }, 100);

    })
}

function followCursor(xScale, yScale) {
    window.addEventListener("mousemove", function (coord) {
        // console.log(coord.clientX, coord.clientY);
        document.querySelector('#minCircle').style.transform = `translate(${coord.clientX}px,${coord.clientY}px) scale(${xScale},${yScale})`
    })
}

function firstPageAnimate() {
    var li = gsap.timeline();
    li.from('#nav', {
        y: '-10',
        opacity: 0,
        duration: 1.5,
        delay: -0.2,
        ease: Expo.easeInOut,
    }, 0)
        .to('.containerElem, .containerElem2', {
            y: 0,
            ease: Expo.easeInOut,
            duration: 2,
            delay: -0.2,
        }, 0)
        .to('.containerElem2', {
            y: 0,
            ease: Expo.easeInOut,
            duration: 2,
            delay: -0.5,
        }, 0)
        .from('#heroFooter', {
            opacity: 0,
            delay: -0.1,
        })
}

document.querySelectorAll('.elementBox').forEach(function (elem) {
    let rotateDiff = 0;
    let Diff = 0;
    elem.addEventListener('mouseleave', function (pos) {
        gsap.to(elem.querySelector('img'), {
            opacity: 0,
            ease: Power3,
        })

    })
    elem.addEventListener('mousemove', function (pos) {
        var balanceHeight = pos.clientY - elem.getBoundingClientRect().top;
        var balanceWidth = pos.clientX - elem.getBoundingClientRect().left;
        rotateDiff = pos.clientX - Diff;
        Diff = pos.clientX;
        gsap.to(elem.querySelector('img'), {
            opacity: 1,
            top: balanceHeight,
            left: balanceWidth,
            rotate: gsap.utils.clamp(-20, 20, rotateDiff * 0.5),
            duration: 0.3,
            ease: "power3.out"
        })
    })
})

// console.log(document.querySelector('#timeX'))
const currentTime = new Date();
let hour = currentTime.getHours();
// console.log(hour)
let min = currentTime.getMinutes();
// console.log(min)
let sec = currentTime.getSeconds();
// console.log(sec)
document.querySelector('#timeX').innerHTML = `: ${hour}:${min} IST`;

skwizCircle()
firstPageAnimate()
followCursor()

