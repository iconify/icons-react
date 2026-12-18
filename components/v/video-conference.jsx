import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/ji76vwbno.css';
import '../../css/t/txrf0ubeq.css';
import '../../css/f/frl-8_q3t.css';
import '../../css/h/h0sz49hrp.css';
import '../../css/a/al1_nbccl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ji76vwbno"/><line x1="13.5" x2="13.5" y1="4" y2="20"/><line x1="13.5" x2="21.5" y1="12" y2="12"/><circle class="txrf0ubeq"/><path class="frl-8_q3t"/><circle class="h0sz49hrp"/><circle class="al1_nbccl"/></g>`,
		"fallback": "nodo:video-conference",
	});
}

export default Component;
