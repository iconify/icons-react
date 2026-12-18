import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a3f-1fbkd.css';
import '../../css/d/do6mstbdq.css';
import '../../css/f/fc4ii539j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a3f-1fbkd"/><circle class="do6mstbdq"/><circle class="fc4ii539j"/></g>`,
		"fallback": "nodo:thought-bubble",
	});
}

export default Component;
