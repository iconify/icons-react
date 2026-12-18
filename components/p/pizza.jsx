import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5s8hybed.css';
import '../../css/j/jvhinybnf.css';
import '../../css/y/y4u-o7bze.css';
import '../../css/l/lpixl1otf.css';
import '../../css/u/u-h1a0bzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m5s8hybed"/><path class="jvhinybnf"/><circle class="y4u-o7bze"/><circle class="lpixl1otf"/><circle class="u-h1a0bzr"/></g>`,
		"fallback": "nodo:pizza",
	});
}

export default Component;
