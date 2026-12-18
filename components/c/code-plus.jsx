import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umrh9hbmi.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="umrh9hbmi"/><line x1="13.75" x2="10.25" y1="4.5" y2="19.5"/><path class="s9d8c4bsj"/></g>`,
		"fallback": "nodo:code-plus",
	});
}

export default Component;
