import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pf85kxboy.css';
import '../../css/q/q80y2acmk.css';
import '../../css/x/x0-s-vb_k.css';
import '../../css/l/lxjj_qbwc.css';
import '../../css/y/y9umc3b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path pathLength="100" class="pf85kxboy"/><path class="q80y2acmk"/><path class="x0-s-vb_k"/><path class="lxjj_qbwc"/><path class="y9umc3b8y"/></g>`,
		"fallback": "fmicon:paw-broken",
	});
}

export default Component;
