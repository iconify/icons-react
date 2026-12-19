import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a6ajfn_hw.css';
import '../../css/c/c7b5rac9s.css';
import '../../css/f/f4ek7xbwq.css';
import '../../css/x/x59ejg11u.css';
import '../../css/w/wis8vfbaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a6ajfn_hw"/><path class="c7b5rac9s"/><path class="f4ek7xbwq"/><path class="x59ejg11u"/><path class="wis8vfbaw"/></g>`,
		"fallback": "fmicon:data-bold",
	});
}

export default Component;
