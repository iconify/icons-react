import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vl1-gdb_s.css';
import '../../css/e/egd39zcng.css';
import '../../css/i/iok34csrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vl1-gdb_s"/><path class="egd39zcng"/><path class="iok34csrh"/></g>`,
		"fallback": "fmicon:slider-vertical-bold",
	});
}

export default Component;
