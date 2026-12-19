import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/c5f1xpbhd.css';
import '../../css/v/ve1myjbsk.css';
import '../../css/m/mjdvq_bkw.css';
import '../../css/c/cduf3lblh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="c5f1xpbhd"/><path class="ve1myjbsk"/><path class="mjdvq_bkw"/><path class="cduf3lblh"/></g>`,
		"fallback": "fmicon:archive-book-broken",
	});
}

export default Component;
