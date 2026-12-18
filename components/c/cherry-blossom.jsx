import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l6g_bpbss.css';
import '../../css/r/rdrr-lb6b.css';
import '../../css/l/lq_i5tsle.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l6g_bpbss"/><circle class="rdrr-lb6b"/><path class="lq_i5tsle"/></g>`,
		"fallback": "nodo:cherry-blossom",
	});
}

export default Component;
