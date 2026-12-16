import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/k/kvt73ntup.css';
import '../../css/h/hruivkbqc.css';
import '../../css/n/nrt9x4d-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="kvt73ntup wm-shadow"/><path class="hruivkbqc wm-shadow"/><path class="nrt9x4d-x"/></g>`,
		"fallback": "withicons-brutal:cupid-bow",
	});
}

export default Component;
