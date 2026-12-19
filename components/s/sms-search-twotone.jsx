import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jihhskubo.css';
import '../../css/j/juojrmb8d.css';
import '../../css/n/n52mgrb1s.css';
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
		"content": `<g class="hntgybcog"><path class="jihhskubo"/><path class="juojrmb8d"/><g class="n52mgrb1s"><path class="tboei9bqv"/><path class="wqk_u-fqd"/></g></g>`,
		"fallback": "fmicon:sms-search-twotone",
	});
}

export default Component;
