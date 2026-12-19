import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kihr2vy3n.css';
import '../../css/t/tlcz55b3c.css';
import '../../css/d/d7vjh9b2h.css';
import '../../css/f/f5sd4ebsq.css';
import '../../css/m/m-flnhbnc.css';
import '../../css/r/rc2dp5x6b.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kihr2vy3n"/><path class="tlcz55b3c"/><path class="d7vjh9b2h"/><path class="f5sd4ebsq"/><path class="m-flnhbnc"/><path class="rc2dp5x6b"/><path class="tboei9bqv"/><path class="wqk_u-fqd"/></g>`,
		"fallback": "fmicon:global-search-broken",
	});
}

export default Component;
