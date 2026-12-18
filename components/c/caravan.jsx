import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/smi2rlyzs.css';
import '../../css/d/d5ppwb57w.css';
import '../../css/o/ofkt_45xx.css';
import '../../css/r/r0jh6ccrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="smi2rlyzs"/><circle class="d5ppwb57w"/><rect class="ofkt_45xx"/><path class="r0jh6ccrr"/></g>`,
		"fallback": "nodo:caravan",
	});
}

export default Component;
