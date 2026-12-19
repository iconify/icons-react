import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ka95_bcvx.css';
import '../../css/u/u3b1xccpd.css';
import '../../css/e/el5x7wb8n.css';
import '../../css/s/s1rj1zb1b.css';
import '../../css/n/nklsycb4g.css';
import '../../css/k/kiuyapbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ka95_bcvx"/><path class="u3b1xccpd"/><path class="el5x7wb8n"/><path class="s1rj1zb1b"/><path class="nklsycb4g"/><path class="kiuyapbna"/></g>`,
		"fallback": "fmicon:lifebuoy",
	});
}

export default Component;
