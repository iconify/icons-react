import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdy1q_bjf.css';
import '../../css/p/ptvu1u_4n.css';
import '../../css/e/ecyiiytap.css';
import '../../css/j/j7v8dy70z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="vdy1q_bjf"/><circle class="ptvu1u_4n"/><circle class="ecyiiytap"/><path class="j7v8dy70z"/></g>`,
		"fallback": "nodo:equalizer",
	});
}

export default Component;
