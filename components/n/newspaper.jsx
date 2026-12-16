import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/ij92_kw_m.css';
import '../../css/s/stm8fhitl.css';
import '../../css/h/hvv_ebkct.css';
import '../../css/o/o4i952lyw.css';
import '../../css/p/pqeveht9o.css';
import '../../css/q/qbieo_b1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ij92_kw_m wm-shadow"/><path class="stm8fhitl wm-shadow"/><path class="hvv_ebkct"/><path class="o4i952lyw"/><path class="pqeveht9o"/><path class="qbieo_b1p"/></g>`,
		"fallback": "withicons-brutal:newspaper",
	});
}

export default Component;
