import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c0hiksbuy.css';
import '../../css/a/ab3rd1ajj.css';
import '../../css/u/u8duaewji.css';
import '../../css/x/x8b-gdbns.css';
import '../../css/y/yh6_79bjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c0hiksbuy"/><path class="ab3rd1ajj"/><path class="u8duaewji"/><path class="x8b-gdbns"/><path class="yh6_79bjr"/></g>`,
		"fallback": "fmicon:ruler-bulk",
	});
}

export default Component;
