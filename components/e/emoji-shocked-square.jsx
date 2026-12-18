import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/c/cq9mz-bks.css';
import '../../css/a/adibz1bay.css';
import '../../css/l/l2rmvtq0c.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="cq9mz-bks"/><path class="adibz1bay"/><path class="l2rmvtq0c"/><path class="q7j0vmh9z"/></g>`,
		"fallback": "biskit:emoji-shocked-square",
	});
}

export default Component;
