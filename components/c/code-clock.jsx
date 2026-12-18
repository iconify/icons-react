import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umrh9hbmi.css';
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
		"content": `<g class="hntgybcog"><path class="umrh9hbmi"/><line x1="13.75" x2="10.25" y1="4.5" y2="19.5"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:code-clock",
	});
}

export default Component;
