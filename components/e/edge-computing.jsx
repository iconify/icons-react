import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jlff1nrkb.css';
import '../../css/z/zi_rtix3b.css';
import '../../css/s/sl-ue2blc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jlff1nrkb"/><line x1="12" x2="12" y1="9.85" y2="13"/><rect class="zi_rtix3b"/><path class="sl-ue2blc"/></g>`,
		"fallback": "nodo:edge-computing",
	});
}

export default Component;
