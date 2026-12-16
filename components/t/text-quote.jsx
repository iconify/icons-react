import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/d57hhac2s.css';
import '../../css/x/xxa711rok.css';
import '../../css/l/lnoluhb3x.css';
import '../../css/o/o0oqh_n7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="d57hhac2s wm-shadow"/><path class="wm-shadow xxa711rok"/><path class="lnoluhb3x"/><path class="o0oqh_n7q"/></g>`,
		"fallback": "withicons-brutal:text-quote",
	});
}

export default Component;
