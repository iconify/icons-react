import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2hyaab2l.css';
import '../../css/p/pmgxe6ilg.css';
import '../../css/l/lrr9i7btz.css';
import '../../css/u/u68hhbb6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f2hyaab2l"/><circle class="pmgxe6ilg"/><circle class="lrr9i7btz"/><path class="u68hhbb6z"/><line x1="12" x2="12" y1="11.5" y2="16.25"/></g>`,
		"fallback": "nodo:git-fork",
	});
}

export default Component;
