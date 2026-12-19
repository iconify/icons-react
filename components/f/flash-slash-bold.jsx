import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/x/x5y6yyamt.css';
import '../../css/a/ah935ssfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e4huvq9ck"/><path class="x5y6yyamt"/><path class="ah935ssfl"/></g>`,
		"fallback": "fmicon:flash-slash-bold",
	});
}

export default Component;
