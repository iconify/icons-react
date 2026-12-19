import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rowk9fd0q.css';
import '../../css/n/nlsjlt4my.css';
import '../../css/x/xu6znnjxi.css';
import '../../css/z/zh-uonblz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rowk9fd0q"/><path class="nlsjlt4my"/><path class="xu6znnjxi"/><path class="zh-uonblz"/></g>`,
		"fallback": "fmicon:plug-bulk",
	});
}

export default Component;
