import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xmtjgmbwl.css';
import '../../css/e/ep4d3acdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xmtjgmbwl"/><path class="ep4d3acdt"/></g>`,
		"fallback": "kubai-line:sun",
	});
}

export default Component;
