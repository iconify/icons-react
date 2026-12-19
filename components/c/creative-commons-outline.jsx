import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/u/udf099kgx.css';
import '../../css/j/jt-zb76ez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="udf099kgx"/><path class="jt-zb76ez"/></g>`,
		"fallback": "fmicon:creative-commons-outline",
	});
}

export default Component;
