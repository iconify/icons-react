import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z3wscybcc.css';
import '../../css/g/gh-ljzbag.css';
import '../../css/o/oepdebn4v.css';
import '../../css/c/ccv5qo1au.css';
import '../../css/k/kwtog-bfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z3wscybcc"/><path class="gh-ljzbag"/><path class="oepdebn4v"/><path class="ccv5qo1au"/><path class="kwtog-bfi"/></g>`,
		"fallback": "fmicon:routing-2-outline",
	});
}

export default Component;
