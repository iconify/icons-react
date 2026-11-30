import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.dy1cz5-az {
  d: path("M7.13477 3.6788C8.48287 2.6258 10.1698 2 12.0004 2C16.4187 2 20.0004 5.6459 20.0004 10.1433C20.0004 11.8799 19.6137 13.7293 18.9064 15.4504");
}

.e9xfh7p0r {
  d: path("M14.7207 11.2653C14.8998 10.8808 14.9998 10.4521 14.9998 10C14.9998 9.8296 14.9856 9.6626 14.9583 9.5");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.lm-r8xtei {
  d: path("M5 15.2161C4.3525 13.5622 4 11.8013 4 10.1433C4 8.39859 4.539 6.78209 5.4568 5.45679");
}

.m-cuamb-c {
  d: path("M12.4997 7.0415C12.3371 7.0142 12.1701 7 11.9997 7C11.5476 7 11.1189 7.1 10.7344 7.2791");
}

.q0eiaqbuy {
  d: path("M9.1285 9.12854C9.0449 9.40434 9 9.69694 9 10C9 11.6569 10.3431 13 12 13C12.3031 13 12.5957 12.9551 12.8715 12.8715");
}

.y1izoi37x {
  d: path("M17.7281 17.7281C16.6323 19.4468 15.1805 20.8715 13.4628 21.6743C12.5342 22.1084 11.4656 22.1084 10.537 21.6743C9.26464 21.0796 8.13824 20.1438 7.19434 18.9999");
}
</style><g class="hntgybcog"><path class="m-cuamb-c"/><path class="q0eiaqbuy"/><path class="e9xfh7p0r"/><path class="lm-r8xtei"/><path class="dy1cz5-az"/><path class="y1izoi37x"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:map-point-off-broken",
	});
}

export default Component;
