import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/njf0tgb8o.css';
import '../../css/n/nr2l7pbyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="njf0tgb8o"/><path class="nr2l7pbyr"/></g>`,
		"fallback": "nodo:trending-down",
	});
}

export default Component;
