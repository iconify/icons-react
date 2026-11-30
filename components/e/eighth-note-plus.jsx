import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wohw-9bms.css';
import '../../css/s/sqs9l3cdu.css';
import '../../css/u/u27_bjb5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wohw-9bms"/><path class="sqs9l3cdu"/><path class="u27_bjb5v"/></g>`,
		"fallback": "iconaut:eighth-note-plus",
	});
}

export default Component;
