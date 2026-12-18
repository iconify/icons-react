import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kd3ytkhjn.css';
import '../../css/x/x9vhnckjk.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kd3ytkhjn"/><path class="x9vhnckjk"/><line x1="12" x2="12" y1="7" y2="8.5"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:refund-check",
	});
}

export default Component;
