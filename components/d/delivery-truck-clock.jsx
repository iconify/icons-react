import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xhp8sv2we.css';
import '../../css/p/pug8hsa2n.css';
import '../../css/y/yh5745btk.css';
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
		"content": `<g class="hntgybcog"><path class="xhp8sv2we"/><circle class="pug8hsa2n"/><path class="yh5745btk"/><line x1="8.5" x2="8.5" y1="6.5" y2="9.5"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:delivery-truck-clock",
	});
}

export default Component;
