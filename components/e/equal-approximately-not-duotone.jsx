import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e2b8gzbad.css';
import '../../css/h/h5gvr1b6p.css';
import '../../css/j/jbiq9pdaz.css';
import '../../css/t/tvc7l19uz.css';
import '../../css/t/tnqvncb2o.css';
import '../../css/e/ey1undbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e2b8gzbad"/><path class="h5gvr1b6p"/><path class="jbiq9pdaz"/><path class="tvc7l19uz"/><path class="tnqvncb2o"/><path class="ey1undbcc"/></g>`,
		"fallback": "kineticons:equal-approximately-not-duotone",
	});
}

export default Component;
