import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/s/s7fm6v9ql.css';
import '../../css/b/bdr-79b_i.css';
import '../../css/n/nj979co6x.css';
import '../../css/v/v2zw-ob2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="s7fm6v9ql"/><path class="bdr-79b_i"/><path class="nj979co6x"/><path class="v2zw-ob2i"/></g>`,
		"fallback": "fmicon:quote-up-square-outline",
	});
}

export default Component;
