import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f3_ss3r4x.css';
import '../../css/c/cw36_6mco.css';
import '../../css/f/fule2z54o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f3_ss3r4x"/><path class="cw36_6mco wm-a"/><path class="fule2z54o"/></g>`,
		"fallback": "withicons:chart-bubble-duo",
	});
}

export default Component;
