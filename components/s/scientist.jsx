import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/l/ln0g79b4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="ln0g79b4i"/><line x1="15.25" x2="18.75" y1="13" y2="13"/><line x1="14.75" x2="18.75" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:scientist",
	});
}

export default Component;
