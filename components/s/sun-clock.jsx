import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q29_arbyg.css';
import '../../css/v/vvc-0gm3n.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q29_arbyg"/><line x1="12" x2="12" y1="3" y2="5"/><line x1="3" x2="5" y1="12" y2="12"/><line x1="5.64" x2="7.05" y1="5.64" y2="7.05"/><line x1="5.64" x2="7.05" y1="18.36" y2="16.95"/><line x1="16.95" x2="18.36" y1="7.05" y2="5.64"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:sun-clock",
	});
}

export default Component;
