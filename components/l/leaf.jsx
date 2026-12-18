import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pt2gaqluq.css';
import '../../css/t/tlog03boq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="pt2gaqluq"/><path class="tlog03boq"/></g>`,
		"fallback": "biskit:leaf",
	});
}

export default Component;
