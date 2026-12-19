import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kbdyo5bei.css';
import '../../css/a/a2zhasbpw.css';
import '../../css/u/u83gdkbuw.css';
import '../../css/z/zj3a4pw1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kbdyo5bei"/><path class="a2zhasbpw"/><path class="u83gdkbuw"/><path class="zj3a4pw1i"/></g>`,
		"fallback": "fmicon:story-outline",
	});
}

export default Component;
