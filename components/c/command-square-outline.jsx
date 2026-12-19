import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mvdjtobkf.css';
import '../../css/j/jtsf8g6vy.css';
import '../../css/g/gj_1i7ccg.css';
import '../../css/j/jqytw1b2r.css';
import '../../css/a/azar3l4wv.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mvdjtobkf"/><path class="jtsf8g6vy"/><path class="gj_1i7ccg"/><path class="jqytw1b2r"/><path class="azar3l4wv"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:command-square-outline",
	});
}

export default Component;
