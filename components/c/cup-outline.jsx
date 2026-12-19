import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x_xa2bcjm.css';
import '../../css/v/vfsq62whb.css';
import '../../css/w/wir0evb4k.css';
import '../../css/o/of0klfbsy.css';
import '../../css/j/jalu6wb7i.css';
import '../../css/z/zz0xb6ltm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x_xa2bcjm"/><path class="vfsq62whb"/><path class="wir0evb4k"/><path class="of0klfbsy"/><path class="jalu6wb7i"/><path class="zz0xb6ltm"/></g>`,
		"fallback": "fmicon:cup-outline",
	});
}

export default Component;
