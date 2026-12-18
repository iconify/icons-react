import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sb6pk9_pi.css';
import '../../css/i/ifzq_4btz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sb6pk9_pi"/><path class="ifzq_4btz"/><line x1="12" x2="12" y1="17.5" y2="21"/></g>`,
		"fallback": "nodo:microphone",
	});
}

export default Component;
