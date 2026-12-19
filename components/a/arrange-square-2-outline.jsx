import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/y/yt46v8bst.css';
import '../../css/u/ulrq0yb_j.css';
import '../../css/u/uqif7xbqk.css';
import '../../css/z/zplnd5u9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="yt46v8bst"/><path class="ulrq0yb_j"/><path class="uqif7xbqk"/><path class="zplnd5u9j"/></g>`,
		"fallback": "fmicon:arrange-square-2-outline",
	});
}

export default Component;
