import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yr90mx9ep.css';
import '../../css/t/tr9v0vb9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yr90mx9ep"/><path class="tr9v0vb9z"/></g>`,
		"fallback": "nodo:branch",
	});
}

export default Component;
