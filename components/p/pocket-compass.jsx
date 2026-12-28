import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eqc9j7bjo.css';
import '../../css/m/mrg81s1xm.css';
import '../../css/c/c97nzwykn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eqc9j7bjo"/><path class="mrg81s1xm"/><path class="c97nzwykn"/></g>`,
		"fallback": "kubai-line:pocket-compass",
	});
}

export default Component;
