import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/emb5gsb9d.css';
import '../../css/y/yd5prybti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="emb5gsb9d"/><line x1="8.5" x2="15.5" y1="11" y2="11"/><path class="yd5prybti"/></g>`,
		"fallback": "nodo:tab-lock",
	});
}

export default Component;
