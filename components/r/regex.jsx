import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/psbfhqlde.css';
import '../../css/v/vsankjbdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="psbfhqlde"/><path class="vsankjbdo"/></g>`,
		"fallback": "kubai-line:regex",
	});
}

export default Component;
