import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/exkayhmun.css';
import '../../css/z/zwmrx-bur.css';
import '../../css/r/rr1ot8rrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="exkayhmun"/><rect class="zwmrx-bur"/><path class="rr1ot8rrq"/><line x1="12.5" x2="18" y1="6.75" y2="6.75"/><line x1="12.5" x2="16" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:code-notebook",
	});
}

export default Component;
