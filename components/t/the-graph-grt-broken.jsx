import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/u5kl9nb3f.css';
import '../../css/k/kuiuzus0p.css';
import '../../css/h/hj_-accpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="u5kl9nb3f"/><path class="kuiuzus0p"/><path class="hj_-accpb"/></g>`,
		"fallback": "fmicon:the-graph-grt-broken",
	});
}

export default Component;
