import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kihr2vy3n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xqcjxtbmv.css';
import '../../css/d/d7vjh9b2h.css';
import '../../css/f/f5sd4ebsq.css';
import '../../css/l/lwi9rsbms.css';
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
		"content": `<g class="hntgybcog"><path class="kihr2vy3n"/><g class="n52mgrb1s"><path class="xqcjxtbmv"/><path class="d7vjh9b2h"/><path class="f5sd4ebsq"/><path class="lwi9rsbms"/></g><path class="tboei9bqv"/><path class="wqk_u-fqd"/></g>`,
		"fallback": "fmicon:global-search-twotone",
	});
}

export default Component;
