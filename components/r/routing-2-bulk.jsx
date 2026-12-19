import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqbcqm8fz.css';
import '../../css/y/yncqu9bvj.css';
import '../../css/k/kwtog-bfi.css';
import '../../css/g/gh-ljzbag.css';
import '../../css/z/z3wscybcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gqbcqm8fz"/><path class="yncqu9bvj"/><path class="kwtog-bfi"/><path class="gh-ljzbag"/><path class="z3wscybcc"/></g>`,
		"fallback": "fmicon:routing-2-bulk",
	});
}

export default Component;
