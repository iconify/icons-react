import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q2bnw0-re.css';
import '../../css/a/apgfoev5k.css';
import '../../css/q/q6rqknbvc.css';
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
		"content": `<g class="hntgybcog"><path class="q2bnw0-re"/><path class="apgfoev5k"/><path class="q6rqknbvc"/><path class="tboei9bqv"/><path class="wqk_u-fqd"/></g>`,
		"fallback": "fmicon:sms-search-broken",
	});
}

export default Component;
