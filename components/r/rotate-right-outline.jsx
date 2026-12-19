import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bj27bqbdw.css';
import '../../css/m/mv2na1beo.css';
import '../../css/n/nk1i09b1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bj27bqbdw"/><path class="mv2na1beo"/><path class="nk1i09b1o"/></g>`,
		"fallback": "fmicon:rotate-right-outline",
	});
}

export default Component;
