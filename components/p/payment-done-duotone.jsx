import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l6okwdb7n.css';
import '../../css/y/yfp938qeq.css';
import '../../css/n/n9baun0jc.css';
import '../../css/o/ogms7d75c.css';
import '../../css/a/a6qpeflvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l6okwdb7n"/><path class="yfp938qeq"/><path class="n9baun0jc"/><path class="ogms7d75c"/><path class="a6qpeflvy"/></g>`,
		"fallback": "kineticons:payment-done-duotone",
	});
}

export default Component;
