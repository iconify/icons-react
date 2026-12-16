import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/sqsi_q7jt.css';
import '../../css/i/i4c24rbrv.css';
import '../../css/j/j0ew5yurm.css';
import '../../css/o/oq0l-5-8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="sqsi_q7jt wm-shadow"/><path class="i4c24rbrv wm-shadow"/><path class="j0ew5yurm"/><path class="oq0l-5-8i"/></g>`,
		"fallback": "withicons-brutal:undo-2",
	});
}

export default Component;
