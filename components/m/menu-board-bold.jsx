import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xv4v1gtsc.css';
import '../../css/r/rbo_r-bgx.css';
import '../../css/v/vi42nybxf.css';
import '../../css/i/iihnp8ezj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xv4v1gtsc"/><path class="rbo_r-bgx"/><path class="vi42nybxf"/><path class="iihnp8ezj"/></g>`,
		"fallback": "fmicon:menu-board-bold",
	});
}

export default Component;
