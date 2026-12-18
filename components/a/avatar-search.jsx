import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/fa_qduckq.css';
import '../../css/t/tvec0zbmn.css';
import '../../css/j/juzmctrzf.css';
import '../../css/b/by0vinbrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="fa_qduckq"/><path class="tvec0zbmn"/><path class="juzmctrzf"/><path class="by0vinbrn"/></g>`,
		"fallback": "biskit:avatar-search",
	});
}

export default Component;
