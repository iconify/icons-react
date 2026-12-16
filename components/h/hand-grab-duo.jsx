import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iwdbxi49z.css';
import '../../css/e/e4fdphdph.css';
import '../../css/t/t43p0ehnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iwdbxi49z wm-k"/><path class="e4fdphdph wm-k"/><path class="t43p0ehnk wm-k"/></g>`,
		"fallback": "withicons:hand-grab-duo",
	});
}

export default Component;
