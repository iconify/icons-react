import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/t/tx2mynt0y.css';
import '../../css/t/t5oh4o42b.css';
import '../../css/i/itdp0abav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><circle class="tx2mynt0y"/><circle class="t5oh4o42b"/><path class="itdp0abav"/></g>`,
		"fallback": "nodo:turntable",
	});
}

export default Component;
