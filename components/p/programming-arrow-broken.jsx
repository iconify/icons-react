import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/po4ixjbcr.css';
import '../../css/l/lh6s62bie.css';
import '../../css/m/m2q4uo4lc.css';
import '../../css/i/ihflkcz_b.css';
import '../../css/x/xxme0bc9p.css';
import '../../css/x/xqdf08b9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="po4ixjbcr"/><path class="lh6s62bie"/><path class="m2q4uo4lc"/><path class="ihflkcz_b"/><path class="xxme0bc9p"/><path class="xqdf08b9n"/></g>`,
		"fallback": "fmicon:programming-arrow-broken",
	});
}

export default Component;
