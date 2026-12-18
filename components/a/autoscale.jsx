import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e04vjobzb.css';
import '../../css/q/qo5lp0rsu.css';
import '../../css/w/wj400431b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="e04vjobzb"/><rect class="qo5lp0rsu"/><line x1="6.5" x2="8.5" y1="7" y2="7"/><line x1="6.5" x2="8.5" y1="17" y2="17"/><line x1="18.5" x2="18.5" y1="4" y2="20"/><path class="wj400431b"/></g>`,
		"fallback": "nodo:autoscale",
	});
}

export default Component;
