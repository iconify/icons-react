import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p91htkxky.css';
import '../../css/v/vv0u9-ufy.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="p91htkxky"/><line x1="6.5" x2="6.5" y1="7" y2="17"/><rect class="vv0u9-ufy"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:microscope-slide",
	});
}

export default Component;
