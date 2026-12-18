import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cgb6m1byh.css';
import '../../css/b/b-0w7abnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cgb6m1byh"/><line x1="11" x2="20" y1="13" y2="4"/><path class="b-0w7abnw"/></g>`,
		"fallback": "nodo:external-link",
	});
}

export default Component;
