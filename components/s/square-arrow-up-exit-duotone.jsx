import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/r/r28mj8bsf.css';
import '../../css/g/g0tjllbol.css';
import '../../css/m/mf4u37b3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="r28mj8bsf"/><path class="g0tjllbol"/><path class="mf4u37b3u"/></g>`,
		"fallback": "kineticons:square-arrow-up-exit-duotone",
	});
}

export default Component;
