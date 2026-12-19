import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wz1kkdqwh.css';
import '../../css/d/dvm8o7vlr.css';
import '../../css/z/zopyfyb0b.css';
import '../../css/s/s22uxprgc.css';
import '../../css/j/js8g2sbwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wz1kkdqwh"/><path class="dvm8o7vlr"/><path class="zopyfyb0b"/><path class="s22uxprgc"/><path class="js8g2sbwz"/></g>`,
		"fallback": "fmicon:translate-bold",
	});
}

export default Component;
