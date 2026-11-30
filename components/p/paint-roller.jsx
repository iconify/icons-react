import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oqz_ncc6e.css';
import '../../css/x/xnup1obpg.css';
import '../../css/e/e7-s6kbud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oqz_ncc6e"/><path class="xnup1obpg"/><path class="e7-s6kbud"/></g>`,
		"fallback": "kubai-line:paint-roller",
	});
}

export default Component;
