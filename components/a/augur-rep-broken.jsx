import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t_abq_bns.css';
import '../../css/w/wzwkz1bxe.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t_abq_bns"/><path class="wzwkz1bxe"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:augur-rep-broken",
	});
}

export default Component;
