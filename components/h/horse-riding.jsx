import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2upbrz3b.css';
import '../../css/d/dpnoktbcr.css';
import '../../css/m/mab5jgdsw.css';
import '../../css/d/dcjsukb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c2upbrz3b"/><path class="dpnoktbcr"/><circle class="mab5jgdsw"/><path class="dcjsukb6w"/></g>`,
		"fallback": "nodo:horse-riding",
	});
}

export default Component;
