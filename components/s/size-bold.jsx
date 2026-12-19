import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/guo_3vb3l.css';
import '../../css/x/xgbafmufn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="guo_3vb3l"/><path class="xgbafmufn"/></g>`,
		"fallback": "fmicon:size-bold",
	});
}

export default Component;
