import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sl2hkogmw.css';
import '../../css/w/wn1o0eb6j.css';
import '../../css/u/udo30wbyd.css';
import '../../css/r/rtka_vbco.css';
import '../../css/v/vx4frnbzu.css';
import '../../css/j/js0fw2zoc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="sl2hkogmw"/><path class="wn1o0eb6j"/><path class="udo30wbyd"/><path class="rtka_vbco"/><path class="vx4frnbzu"/><path class="js0fw2zoc"/></g>`,
		"fallback": "fmicon:gameboy-broken",
	});
}

export default Component;
