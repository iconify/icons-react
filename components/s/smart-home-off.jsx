import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/ds04umksl.css';
import '../../css/s/s8m78wbgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ds04umksl"/><path class="s8m78wbgl"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:smart-home-off",
	});
}

export default Component;
