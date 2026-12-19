import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qykd_ra2j.css';
import '../../css/b/bj-d_hb-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qykd_ra2j"/><path class="bj-d_hb-u"/></g>`,
		"fallback": "fmicon:home-3-broken",
	});
}

export default Component;
