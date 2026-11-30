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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.m5ggk3qfl {
  d: path("M14.3535 21.1539L14.1975 21.6221C14.1604 21.7332 14.1894 21.8559 14.2722 21.9388C14.3551 22.0217 14.4777 22.0506 14.589 22.0135L15.0571 21.8574L15.7806 21.6163C16.0066 21.541 16.1196 21.5033 16.2259 21.4526C16.3514 21.3928 16.4698 21.3196 16.5794 21.2342C16.6722 21.1617 16.7565 21.0775 16.925 20.9091L19.4117 18.4222");
}

.qnxyyjbrb {
  d: path("M17.7891 16.7992C17.7891 16.7992 17.8229 17.3741 18.3301 17.8812C18.8373 18.3884 19.412 18.4222 19.412 18.4222");
}

.s2mksfb4n {
  d: path("M17.7888 16.7992L15.3019 19.286C15.1335 19.4545 15.0493 19.5388 14.9768 19.6315C14.8914 19.7412 14.8181 19.8597 14.7584 19.9851C14.7077 20.0914 14.67 20.2044 14.5947 20.4304L14.3535 21.1539");
}

.s3apk7byz {
  d: path("M16 6C16 8.2091 14.2091 10 12 10C9.7909 10 8 8.2091 8 6C8 3.7909 9.7909 2 12 2C14.2091 2 16 3.7909 16 6Z");
}

.tdnifdcnf {
  d: path("M16.5929 13.815C15.293 13.3015 13.7091 13 12 13C7.5817 13 4 15.0147 4 17.5C4 19.8932 4 21.85 11.1428 21.9918");
}

.vtaxjkx7a {
  d: path("M15.0571 21.8574L14.3535 21.1539");
}

.z5ovxcc4f {
  d: path("M17.7891 16.7992L18.0595 16.5287C18.5077 16.0805 19.2344 16.0805 19.6826 16.5287C20.1308 16.9769 20.1308 17.7036 19.6826 18.1518L19.412 18.4222");
}
</style><g class="hntgybcog"><path class="s3apk7byz"/><path class="tdnifdcnf"/><path class="z5ovxcc4f"/><path class="qnxyyjbrb"/><path class="s2mksfb4n"/><path class="m5ggk3qfl"/><path class="vtaxjkx7a"/></g>`,
		"fallback": "solar:user-pen-broken",
	});
}

export default Component;
