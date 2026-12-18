import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c15x03htj.css';
import '../../css/u/ubif27brx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="c15x03htj"/><line x1="2.5" x2="16.5" y1="10" y2="10"/><line x1="5.5" x2="8.5" y1="14" y2="14"/><line x1="19.75" x2="19.75" y1="5.5" y2="13"/><circle class="ubif27brx"/></g>`,
		"fallback": "nodo:fraud",
	});
}

export default Component;
