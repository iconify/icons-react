import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mrq_8jxcc.css';
import '../../css/m/mqww4uboc.css';
import '../../css/o/ojewnjtlx.css';
import '../../css/s/sd-l97k9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mrq_8jxcc"/><path class="mqww4uboc"/><line x1="8.5" x2="8.5" y1="14.75" y2="17.25"/><path class="ojewnjtlx"/><circle class="sd-l97k9e"/></g>`,
		"fallback": "nodo:access-request",
	});
}

export default Component;
