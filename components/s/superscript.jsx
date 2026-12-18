import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbt-hebob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="12.5" y1="8.5" y2="20.5"/><line x1="12.5" x2="3.5" y1="8.5" y2="20.5"/><path class="tbt-hebob"/></g>`,
		"fallback": "nodo:superscript",
	});
}

export default Component;
