import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xj3y3eb2h.css';
import '../../css/c/c5mf0sgjz.css';
import '../../css/g/gqkeb5bbl.css';
import '../../css/p/pxstdegmc.css';
import '../../css/l/lrhp65bse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="xj3y3eb2h"/><path class="c5mf0sgjz"/><path class="gqkeb5bbl"/><path class="pxstdegmc"/><path class="lrhp65bse"/></g>`,
		"fallback": "fmicon:gift-broken",
	});
}

export default Component;
