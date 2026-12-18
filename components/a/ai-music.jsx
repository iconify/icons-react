import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ohe74w7ad.css';
import '../../css/d/d8gmdubsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ohe74w7ad"/><line x1="11" x2="11" y1="17.5" y2="3.5"/><path class="d8gmdubsu"/></g>`,
		"fallback": "nodo:ai-music",
	});
}

export default Component;
