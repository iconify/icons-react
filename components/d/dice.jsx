import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/c/c912v3bis.css';
import '../../css/z/zsg4102to.css';
import '../../css/a/a2bssgbwd.css';
import '../../css/g/g5oxnp7an.css';
import '../../css/t/t14s8qjhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="c912v3bis"/><path class="zsg4102to"/><path class="a2bssgbwd"/><path class="g5oxnp7an"/><path class="t14s8qjhw"/></g>`,
		"fallback": "kubai-line:dice",
	});
}

export default Component;
