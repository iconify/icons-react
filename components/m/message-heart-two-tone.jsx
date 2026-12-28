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

.okb-fxb0v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2C17.8553 2 23 5.8327 23 11C23 16.1673 17.8553 20 12 20C11.2351 20 10.4723 19.9337 9.7236 19.8047L5.4385 21.8984C5.1434 22.0425 4.7961 22.0329 4.5098 21.8721C4.2235 21.7112 4.0344 21.4197 4.0039 21.0928L3.6084 16.8252C1.9521 15.2269 1 13.1718 1 11C1 5.8327 6.1447 2 12 2Z");
  stroke: none;
}

.vmwqowbbx {
  d: path("M4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.5817 6.4772 3 12 3C17.5228 3 22 6.5817 22 11C22 15.4183 17.5228 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624L5 21L4.5686 16.353ZM12 14.5C10.175 12.9846 8 11.6806 8 9.7361C8 8.5011 9.0745 7.5 10.4 7.5C11 7.5 11.537 7.7123 12 8.0833C12.463 7.7123 13 7.5 13.6 7.5C14.9255 7.5 16 8.5011 16 9.7361C16 11.6806 13.825 12.9846 12 14.5Z");
}
</style><g class="nrj6p8qat"><path class="okb-fxb0v"/><path class="vmwqowbbx"/></g>`,
		"fallback": "keyline-icons:message-heart-two-tone",
	});
}

export default Component;
