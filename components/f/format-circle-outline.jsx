import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tokd-vbbq.css';
import '../../css/j/j5pwy0suv.css';
import '../../css/r/rqy1etelp.css';
import '../../css/a/aw6lt_but.css';
import '../../css/v/v_bndhbpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tokd-vbbq"/><path class="j5pwy0suv"/><path class="rqy1etelp"/><path class="aw6lt_but"/><path class="v_bndhbpw"/></g>`,
		"fallback": "fmicon:format-circle-outline",
	});
}

export default Component;
