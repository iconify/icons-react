import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/d/dkoum5bge.css';
import '../../css/k/kmiujqb1l.css';
import '../../css/b/bt-3ibcxk.css';
import '../../css/t/t0c6ldplu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="dkoum5bge wm-deco"/><path class="kmiujqb1l wm-deco"/><path class="bt-3ibcxk wm-k"/><path class="t0c6ldplu wm-deco"/></g>`,
		"fallback": "withicons:tv-minimal-blueprint",
	});
}

export default Component;
