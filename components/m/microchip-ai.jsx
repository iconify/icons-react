import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ares4u2vu.css';
import '../../css/a/a6m15k-en.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><rect class="ares4u2vu"/><path class="a6m15k-en"/></g>`,
		"fallback": "meteor-icons:microchip-ai",
	});
}

export default Component;
