import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jjvphf-6q.css';
import '../../css/c/c-okebcev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jjvphf-6q"/><path class="c-okebcev"/><line x1="3" x2="3" y1="13" y2="19.5"/></g>`,
		"fallback": "nodo:hand-package",
	});
}

export default Component;
