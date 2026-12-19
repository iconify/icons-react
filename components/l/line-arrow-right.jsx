import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qgsvjdb_b.css';
import '../../css/y/yhu1l8bgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qgsvjdb_b"/><path class="yhu1l8bgv"/></g>`,
		"fallback": "fmicon:line-arrow-right",
	});
}

export default Component;
