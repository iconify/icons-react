import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b--bjbc6k.css';
import '../../css/u/u3b1xccpd.css';
import '../../css/r/rtqkprbta.css';
import '../../css/s/s1rj1zb1b.css';
import '../../css/n/nklsycb4g.css';
import '../../css/r/ra8plrb6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b--bjbc6k"/><path class="u3b1xccpd"/><path class="rtqkprbta"/><path class="s1rj1zb1b"/><path class="nklsycb4g"/><path class="ra8plrb6x"/></g>`,
		"fallback": "fmicon:lifebuoy-broken",
	});
}

export default Component;
