import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu17dac9b.css';
import '../../css/i/i9zqf6t1m.css';
import '../../css/p/piax71_iw.css';
import '../../css/c/cv4v4kbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uu17dac9b"/><path class="i9zqf6t1m"/><path class="piax71_iw"/><path class="cv4v4kbtp"/></g>`,
		"fallback": "fmicon:archive-book-twotone",
	});
}

export default Component;
