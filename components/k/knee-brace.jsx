import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wkmw_6z4d.css';
import '../../css/r/rzyzgqcqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wkmw_6z4d"/><circle class="rzyzgqcqn"/></g>`,
		"fallback": "nodo:knee-brace",
	});
}

export default Component;
