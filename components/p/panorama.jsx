import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nwpvknbmr.css';
import '../../css/r/rmkb9ibyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nwpvknbmr"/><path class="rmkb9ibyd"/></g>`,
		"fallback": "kubai-line:panorama",
	});
}

export default Component;
