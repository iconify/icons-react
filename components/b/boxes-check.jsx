import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cntuz0mpr.css';
import '../../css/w/wq73vfb5v.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cntuz0mpr"/><line x1="12" x2="7" y1="8" y2="5.5"/><line x1="12" x2="17" y1="8" y2="5.5"/><line x1="12" x2="12" y1="8" y2="12.5"/><path class="wq73vfb5v"/><line x1="7.5" x2="7.5" y1="13.75" y2="16"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:boxes-check",
	});
}

export default Component;
