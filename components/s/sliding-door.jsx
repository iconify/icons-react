import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bhgkr2q1e.css';
import '../../css/l/lgdgcxb8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bhgkr2q1e"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><line x1="12" x2="12" y1="3" y2="21"/><path class="lgdgcxb8h"/></g>`,
		"fallback": "nodo:sliding-door",
	});
}

export default Component;
