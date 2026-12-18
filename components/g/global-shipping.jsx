import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s9h07_bvz.css';
import '../../css/a/al29mrbzj.css';
import '../../css/s/s29h-0c9n.css';
import '../../css/d/df--_gb5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s9h07_bvz"/><line x1="3" x2="17" y1="10" y2="10"/><path class="al29mrbzj"/><rect class="s29h-0c9n"/><path class="df--_gb5p"/></g>`,
		"fallback": "nodo:global-shipping",
	});
}

export default Component;
