import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/s/s6tu_pb7m.css';
import '../../css/s/sofh83b9e.css';
import '../../css/e/e1-21wt_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="s6tu_pb7m"/><path class="sofh83b9e"/><path class="e1-21wt_n"/></g>`,
		"fallback": "kineticons:square-off-duotone",
	});
}

export default Component;
