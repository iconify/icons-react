import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k-ugg3b_x.css';
import '../../css/p/p8_kr4cwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k-ugg3b_x"/><line x1="10.5" x2="18.5" y1="10.5" y2="18.5"/><rect class="p8_kr4cwx"/></g>`,
		"fallback": "nodo:gavel",
	});
}

export default Component;
