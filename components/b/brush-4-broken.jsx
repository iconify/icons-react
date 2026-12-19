import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jrx2_4b2i.css';
import '../../css/s/sabb7lpbm.css';
import '../../css/b/bt50dhe6b.css';
import '../../css/x/x_jwp_bge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jrx2_4b2i"/><path class="sabb7lpbm"/><path class="bt50dhe6b"/><path class="x_jwp_bge"/></g>`,
		"fallback": "fmicon:brush-4-broken",
	});
}

export default Component;
