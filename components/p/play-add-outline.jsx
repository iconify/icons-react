import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yd3cikbyy.css';
import '../../css/r/rhhixjmuo.css';
import '../../css/h/h9jbiibww.css';
import '../../css/r/rz3pzjbbi.css';
import '../../css/h/h7_5brl9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yd3cikbyy"/><path class="rhhixjmuo"/><path class="h9jbiibww"/><path class="rz3pzjbbi"/><path class="h7_5brl9c"/></g>`,
		"fallback": "fmicon:play-add-outline",
	});
}

export default Component;
