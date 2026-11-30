import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gtua5xbxh.css';
import '../../css/m/m0s8g7bbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gtua5xbxh"/><path class="m0s8g7bbc"/></g>`,
		"fallback": "kubai-line:badge-verified",
	});
}

export default Component;
