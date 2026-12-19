import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zo_gu191m.css';
import '../../css/b/bb2o7pbdt.css';
import '../../css/o/ojde7ib_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zo_gu191m"/><path class="bb2o7pbdt"/><path class="ojde7ib_q"/></g>`,
		"fallback": "fmicon:smileys-bold",
	});
}

export default Component;
