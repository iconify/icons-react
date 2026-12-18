import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m7r56db9z.css';
import '../../css/z/z-ze1jbyb.css';
import '../../css/a/a3f3knoix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m7r56db9z"/><circle class="z-ze1jbyb"/><line x1="12" x2="12" y1="13.75" y2="21"/><path class="a3f3knoix"/></g>`,
		"fallback": "nodo:flower",
	});
}

export default Component;
