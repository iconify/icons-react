import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a8l8skb8b.css';
import '../../css/o/obh-iclmx.css';
import '../../css/t/tbpq_nu5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a8l8skb8b"/><path class="obh-iclmx"/><line x1="12" x2="12" y1="9" y2="21"/><path class="tbpq_nu5e"/><line x1="14" x2="16" y1="14" y2="14"/></g>`,
		"fallback": "nodo:lab-coat",
	});
}

export default Component;
