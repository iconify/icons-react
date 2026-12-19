import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mt3tde5sh.css';
import '../../css/l/l8__r9yza.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';
import '../../css/t/t-007b-3c.css';
import '../../css/n/nuft6k_mb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mt3tde5sh"/><path class="l8__r9yza"/><path class="tboei9bqv"/><path class="wqk_u-fqd"/><path class="t-007b-3c"/><path class="nuft6k_mb"/></g>`,
		"fallback": "fmicon:receipt-search-broken",
	});
}

export default Component;
