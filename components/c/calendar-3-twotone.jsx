import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f2vdelbay.css';
import '../../css/b/b41oqkbqv.css';
import '../../css/z/z39k88b5j.css';
import '../../css/y/yy18nrbrl.css';
import '../../css/n/nlvfmybxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f2vdelbay"/><path class="b41oqkbqv"/><path class="z39k88b5j"/><path class="yy18nrbrl"/><path class="nlvfmybxu"/></g>`,
		"fallback": "fmicon:calendar-3-twotone",
	});
}

export default Component;
