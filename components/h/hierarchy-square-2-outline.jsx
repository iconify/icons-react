import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jy97okb5a.css';
import '../../css/u/u58ul9bvi.css';
import '../../css/j/j5wbstbie.css';
import '../../css/z/zw44a1bfv.css';
import '../../css/w/wq0-6nebh.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jy97okb5a"/><path class="u58ul9bvi"/><path class="j5wbstbie"/><path class="zw44a1bfv"/><path class="wq0-6nebh"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:hierarchy-square-2-outline",
	});
}

export default Component;
