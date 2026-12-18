import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6g1jgnze.css';
import '../../css/b/b3rexfbvd.css';
import '../../css/y/y0h9v4b7a.css';
import '../../css/k/kdace-7bm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k6g1jgnze"/><line x1="11" x2="11" y1="14.5" y2="16.75"/><path class="b3rexfbvd"/><circle class="y0h9v4b7a"/><path class="kdace-7bm"/></g>`,
		"fallback": "nodo:hand-long-press",
	});
}

export default Component;
