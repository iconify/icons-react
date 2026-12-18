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

.pjsiddbwl {
  d: path("M22 19L16 19");
}

.z81_cpfis {
  fill: currentColor;
  d: path("M12 1C17.4681 1 22.106 5.0166 22.8872 10.4286C22.9079 10.5722 22.8652 10.7177 22.7703 10.8273C22.6753 10.937 22.5374 11 22.3923 11L16.9658 11C16.7774 8.2182 15.8031 5.4794 14.0649 3L9.9351 3C8.1969 5.4793 7.2226 8.2182 7.0342 11L3 11L3 13L9.0389 13C9.2658 15.9102 10.4862 18.7918 12.7474 21.3356C13.009 21.63 13.0736 22.0504 12.9122 22.4097C12.7509 22.7689 12.3938 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1ZM12 3.5713C13.7801 5.8823 14.7568 8.4349 14.958 11L9.042 11C9.2432 8.4349 10.2199 5.8823 12 3.5713Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="z81_cpfis"/><path class="pjsiddbwl"/></g>`,
		"fallback": "keyline-icons:globe-minus-fill",
	});
}

export default Component;
