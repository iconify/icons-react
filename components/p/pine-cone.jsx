import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/epk5f1bqk.css';
import '../../css/q/qiwfqpb4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="epk5f1bqk"/><line x1="12" x2="12" y1="4.5" y2="2.75"/><path class="qiwfqpb4u"/></g>`,
		"fallback": "nodo:pine-cone",
	});
}

export default Component;
