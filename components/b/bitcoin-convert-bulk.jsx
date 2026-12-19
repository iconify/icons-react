import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zlkwvnbhu.css';
import '../../css/t/t7ncz5hqw.css';
import '../../css/i/iwctq0b4z.css';
import '../../css/e/e7eylobvt.css';
import '../../css/j/jj77ftbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path clip-rule="evenodd" class="zlkwvnbhu"/><path clip-rule="evenodd" class="t7ncz5hqw"/><path class="iwctq0b4z"/><path class="e7eylobvt"/><path class="jj77ftbun"/></g>`,
		"fallback": "fmicon:bitcoin-convert-bulk",
	});
}

export default Component;
