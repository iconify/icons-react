import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sceje0bcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sceje0bcj"/><line x1="8.5" x2="15.5" y1="8" y2="8"/><line x1="8.5" x2="15.5" y1="11.5" y2="11.5"/><line x1="8.5" x2="12.5" y1="15" y2="15"/></g>`,
		"fallback": "nodo:receipt",
	});
}

export default Component;
