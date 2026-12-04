import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rqz0-klxb.css';
import '../../css/e/evukybc1p.css';
import '../../css/o/ol7jnsbqf.css';
import '../../css/q/qnmufby7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rqz0-klxb"/><path class="evukybc1p"/><path class="ol7jnsbqf"/><path class="qnmufby7n"/></g>`,
		"fallback": "iconaut:outlet-type-j",
	});
}

export default Component;
