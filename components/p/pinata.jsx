import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/atxxw0u6w.css';
import '../../css/g/g5iwqwb6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="atxxw0u6w"/><line x1="8.5" x2="8.5" y1="16" y2="20.5"/><line x1="16.25" x2="16.25" y1="16" y2="20.5"/><line x1="13.5" x2="13.5" y1="2.75" y2="10.5"/><path class="g5iwqwb6p"/><line x1="6.5" x2="18.5" y1="13.25" y2="13.25"/></g>`,
		"fallback": "nodo:pinata",
	});
}

export default Component;
