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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rphf6ybon {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.7234 19.8057L5.4389 21.8985C4.8104 22.2055 4.0689 21.7889 4.0043 21.0924L3.6081 16.825C1.9807 15.2413 1 13.081 1 11C1 6.1011 6.1264 2 12 2C17.8736 2 23 6.1011 23 11C23 15.8989 17.8736 20 12 20C11.2503 20 10.4661 19.9328 9.7234 19.8057Z");
  stroke: none;
}

.zs_1o7u9g {
  d: path("M9.5808 18.7624L5 21L4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.5817 6.4772 3 12 3C17.5228 3 22 6.5817 22 11C22 15.4183 17.5228 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624ZM12 14.5C10.175 12.9846 8 11.6806 8 9.7361C8 8.5011 9.0745 7.5 10.4 7.5C11 7.5 11.537 7.7123 12 8.0833C12.463 7.7123 13 7.5 13.6 7.5C14.9255 7.5 16 8.5011 16 9.7361C16 11.6806 13.825 12.9846 12 14.5Z");
}
</style><g class="gp_8x1bzb"><path class="rphf6ybon"/><path class="zs_1o7u9g"/></g>`,
		"fallback": "keyline-icons:message-heart-sharp-two-tone",
	});
}

export default Component;
