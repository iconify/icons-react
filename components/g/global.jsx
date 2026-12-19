import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/t/tlcz55b3c.css';
import '../../css/l/lj7x1gv_l.css';
import '../../css/o/od8e-wbwp.css';
import '../../css/q/qqg4_qb_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="tlcz55b3c"/><path class="lj7x1gv_l"/><path class="od8e-wbwp"/><path class="qqg4_qb_h"/></g>`,
		"fallback": "fmicon:global",
	});
}

export default Component;
