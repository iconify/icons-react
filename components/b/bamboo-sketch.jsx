import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pbdn0uk_a.css';
import '../../css/q/qhzj9h3mw.css';
import '../../css/o/o9onvc8nd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="pbdn0uk_a wm-k"/><path class="qhzj9h3mw wm-k"/><path class="o9onvc8nd wm-a"/></g>`,
		"fallback": "withicons:bamboo-sketch",
	});
}

export default Component;
