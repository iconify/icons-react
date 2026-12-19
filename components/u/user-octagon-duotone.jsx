import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/sf4t1nbks.css';
import '../../css/d/dtrvxwmis.css';
import '../../css/t/t2h36_btm.css';
import '../../css/d/dnz1lch1z.css';
import '../../css/m/mk8l-l3zu.css';
import '../../css/e/em1ytp8us.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="sf4t1nbks"/><path class="dtrvxwmis"/><path class="t2h36_btm"/></g><path class="dnz1lch1z"/><path class="mk8l-l3zu"/><path class="em1ytp8us"/></g>`,
		"fallback": "fmicon:user-octagon-duotone",
	});
}

export default Component;
