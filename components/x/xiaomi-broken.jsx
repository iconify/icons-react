import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ap_43k9qb.css';
import '../../css/d/dfeqracck.css';
import '../../css/s/s6ltmcbpy.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ap_43k9qb"/><path class="dfeqracck"/><path class="s6ltmcbpy"/><path class="d-r9l4d2j"/></g>`,
		"fallback": "fmicon:xiaomi-broken",
	});
}

export default Component;
