import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pdvs6-vwo.css';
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
		"content": `<g class="hntgybcog"><path class="pdvs6-vwo"/><line x1="8" x2="16" y1="9.25" y2="9.25"/><line x1="8" x2="13" y1="12.75" y2="12.75"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:chat-clock",
	});
}

export default Component;
