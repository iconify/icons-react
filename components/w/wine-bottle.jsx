import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-p0prlib.css';
import '../../css/q/q60rll86p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w-p0prlib"/><line x1="10.25" x2="13.75" y1="6.5" y2="6.5"/><path class="q60rll86p"/></g>`,
		"fallback": "nodo:wine-bottle",
	});
}

export default Component;
