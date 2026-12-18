import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ih9pyvels.css';
import '../../css/l/lc-_ptbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ih9pyvels"/><path class="lc-_ptbtp"/></g>`,
		"fallback": "nodo:cron-job",
	});
}

export default Component;
