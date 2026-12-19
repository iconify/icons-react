import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rkken_pys.css';
import '../../css/l/l_k5akbzq.css';
import '../../css/b/ba9th1brk.css';
import '../../css/s/sfo1a2baa.css';
import '../../css/q/qb70fvq6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rkken_pys"/><path class="l_k5akbzq"/></g><path class="ba9th1brk"/><path class="sfo1a2baa"/><path class="qb70fvq6h"/></g>`,
		"fallback": "fmicon:html-3-duotone",
	});
}

export default Component;
