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
		"content": `<style>.a7e9chneh {
  d: path("M17.8 18.25H22");
}

.bx2j4r_rz {
  d: path("M16.2127 10.8085L19.0212 9.6851C21.0071 8.8907 22 8.4936 22 8C22 7.5065 21.0071 7.1093 19.0212 6.3149L16.2127 5.1915C14.2268 4.3972 13.2339 4 12 4C10.7661 4 9.7732 4.3972 7.7873 5.1915L4.9788 6.3149C2.9929 7.1093 2 7.5065 2 8C2 8.4936 2.9929 8.8907 4.9788 9.6851L7.7873 10.8085C9.7732 11.6028 10.7661 12 12 12C13.2339 12 14.2268 11.6028 16.2127 10.8085Z");
}

.dgjubrxvv {
  d: path("M20.9101 15.1009C20.4355 14.8806 19.8058 14.6288 19.0212 14.3149L18.2339 14");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.i2srk8vik {
  d: path("M5.7661 14L4.9788 14.3149C2.9929 15.1093 2 15.5065 2 16C2 16.4935 2.9929 16.8907 4.9788 17.6851L7.7873 18.8085C9.7732 19.6028 10.7661 20 12 20C12.914 20 13.6958 19.7821 14.8469 19.3462");
}

.v7mixubuu {
  d: path("M5.7661 10L4.9788 10.3149C2.9929 11.1093 2 11.5065 2 12C2 12.4935 2.9929 12.8907 4.9788 13.6851L7.7873 14.8085C9.7732 15.6028 10.7661 16 12 16C13.2339 16 14.2268 15.6028 16.2127 14.8085L19.0212 13.6851C21.0071 12.8907 22 12.4935 22 12C22 11.5065 21.0071 11.1093 19.0212 10.3149L18.2339 10");
}
</style><g class="hntgybcog"><path class="bx2j4r_rz"/><path class="v7mixubuu"/><path class="i2srk8vik"/><path class="dgjubrxvv"/><path class="a7e9chneh"/></g>`,
		"fallback": "solar:layers-minus-linear",
	});
}

export default Component;
