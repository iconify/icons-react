import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d4tks0ass.css';
import '../../css/i/i6gvqv-wz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d4tks0ass"/><path class="i6gvqv-wz"/><line x1="10.25" x2="10.25" y1="13" y2="20.5"/><line x1="13.75" x2="13.75" y1="13" y2="20.5"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:hangar",
	});
}

export default Component;
