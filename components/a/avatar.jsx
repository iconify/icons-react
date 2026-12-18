import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/fa_qduckq.css';
import '../../css/n/n0a4llbyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="fa_qduckq"/><path class="n0a4llbyn"/></g>`,
		"fallback": "biskit:avatar",
	});
}

export default Component;
