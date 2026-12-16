import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/clk5k7cfm.css';
import '../../css/j/jraeqt6pe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="clk5k7cfm"/><path class="jraeqt6pe wm-a"/></g>`,
		"fallback": "withicons:send-to-back",
	});
}

export default Component;
