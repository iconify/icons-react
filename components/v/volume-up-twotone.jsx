import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sqyq1r_ny.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/u/u4xj3fbho.css';
import '../../css/f/f-e7xcgmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sqyq1r_ny"/><g class="q6jngzbaq"><path class="u4xj3fbho"/><path class="f-e7xcgmp"/></g></g>`,
		"fallback": "fmicon:volume-up-twotone",
	});
}

export default Component;
