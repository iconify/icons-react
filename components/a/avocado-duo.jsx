import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sd24jtb6b.css';
import '../../css/m/mti16y02z.css';
import '../../css/w/w63kddbyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sd24jtb6b"/><path class="mti16y02z wm-a"/><path class="w63kddbyp"/></g>`,
		"fallback": "withicons:avocado-duo",
	});
}

export default Component;
