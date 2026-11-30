import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jqdq5bb6p.css';
import '../../css/f/fd3x0mbey.css';
import '../../css/p/p5h_vlb0m.css';
import '../../css/x/x8qfcsdsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jqdq5bb6p"/><path class="fd3x0mbey"/><path class="p5h_vlb0m"/><path class="fd3x0mbey"/><path class="x8qfcsdsp"/></g>`,
		"fallback": "kineticons:files-duotone",
	});
}

export default Component;
