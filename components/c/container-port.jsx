import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-o7-ubfs.css';
import '../../css/p/pl9_l9ngg.css';
import '../../css/q/q98h0zdcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g-o7-ubfs"/><rect class="pl9_l9ngg"/><line x1="13.5" x2="13.5" y1="13" y2="16"/><line x1="3.25" x2="20.5" y1="4" y2="4"/><line x1="4.75" x2="4.75" y1="4" y2="20.5"/><line x1="17" x2="17" y1="4" y2="7"/><rect class="q98h0zdcf"/></g>`,
		"fallback": "nodo:container-port",
	});
}

export default Component;
