import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x64w0obso.css';
import '../../css/d/d3hgs-beg.css';
import '../../css/l/l7lkwxbge.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/t/t0ypfwxsf.css';
import '../../css/l/l88jzu0nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x64w0obso"/><path class="d3hgs-beg"/><path class="l7lkwxbge"/><path class="x26a8iq1c"/><path class="t0ypfwxsf"/><path class="l88jzu0nn"/></g>`,
		"fallback": "kineticons:move",
	});
}

export default Component;
