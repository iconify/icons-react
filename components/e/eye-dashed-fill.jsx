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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x-b1xxb-a {
  fill: currentColor;
  d: path("M16 12C16 14.2092 14.2092 16 12 16C9.7908 16 8 14.2092 8 12C8 9.7908 9.7908 8 12 8C14.2092 8 16 9.7908 16 12Z");
  stroke: none;
}

.yaujey9ht {
  d: path("M2.4187 13.3934C2.2483 12.9446 2.1079 12.4794 2 12C2.1105 11.5089 2.2552 11.0327 2.4312 10.5738M4.547 7.2128C5.2096 6.5116 5.9685 5.9066 6.7998 5.4167M10.5487 4.1026C11.024 4.0349 11.5086 4 12 4C12.5034 4 12.9997 4.0366 13.4861 4.1076M17.2295 5.434C18.0591 5.9266 18.816 6.5341 19.4764 7.2376M21.5813 10.6066C21.7517 11.0554 21.8921 11.5206 22 12C21.8895 12.4911 21.7448 12.9673 21.5688 13.4262M19.453 16.7872C18.7904 17.4884 18.0315 18.0934 17.2002 18.5833M13.4513 19.8974C12.976 19.9651 12.4914 20 12 20C11.4966 20 11.0003 19.9634 10.5139 19.8924M6.7705 18.566C5.9409 18.0734 5.184 17.4659 4.5236 16.7624");
}
</style><g class="nrj6p8qat"><path class="yaujey9ht"/><path class="x-b1xxb-a"/></g>`,
		"fallback": "keyline-icons:eye-dashed-fill",
	});
}

export default Component;
