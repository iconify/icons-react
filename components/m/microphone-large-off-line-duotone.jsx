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

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.jlcuwybrl {
  d: path("M16.7132 16.7132C15.6145 18.106 13.9116 19 12 19C8.6863 19 6 16.3137 6 13V7.99998C6 7.39378 6.0899 6.80858 6.2571 6.25708M7.49414 4.0382C8.59374 2.7886 10.2049 2 12.0003 2C15.314 2 18.0003 4.6863 18.0003 8V13C18.0003 13.4763 17.9448 13.9397 17.8399 14.384M10 6.5C10 6.5 10.4727 6 12 6C13.5273 6 14 6.5 14 6.5M12.4727 9.01733C13.6268 9.10543 13.9998 9.50003 13.9998 9.50003M21.0007 11V13C21.0007 14.3325 20.7111 15.5974 20.1914 16.7351M18.8444 18.8444C17.1937 20.7757 14.7398 22 12 22C7.0294 22 3 17.9706 3 13V11");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="jlcuwybrl"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:microphone-large-off-line-duotone",
	});
}

export default Component;
