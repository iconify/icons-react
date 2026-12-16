import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/yvb2134mq.css';
import '../../css/s/s4fr_cb5u.css';
import '../../css/r/rx_4cpwsh.css';
import '../../css/h/hcdpexg0l.css';
import '../../css/n/nn7rqpb2r.css';
import '../../css/z/zwhaus8ib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow yvb2134mq"/><path class="s4fr_cb5u"/><path class="rx_4cpwsh"/><path class="hcdpexg0l"/><path class="nn7rqpb2r"/><path class="wm-s zwhaus8ib"/></g>`,
		"fallback": "withicons-retro:monitor-check",
	});
}

export default Component;
