import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/d/drd3q4brs.css';
import '../../css/t/trxxz0bto.css';
import '../../css/j/jmq_icbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="drd3q4brs"/><path class="trxxz0bto"/><path class="jmq_icbgo"/></g>`,
		"fallback": "fmicon:notification-broken",
	});
}

export default Component;
