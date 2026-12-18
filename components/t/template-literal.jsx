import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/do8hbdbgy.css';
import '../../css/u/u5d1-3-fx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="do8hbdbgy"/><line x1="5.5" x2="5.5" y1="5" y2="7.5"/><line x1="5.5" x2="5.5" y1="16.5" y2="19"/><path class="u5d1-3-fx"/></g>`,
		"fallback": "nodo:template-literal",
	});
}

export default Component;
