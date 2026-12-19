import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xws5h1bsj.css';
import '../../css/l/lgjxgacqa.css';
import '../../css/r/r4j_ydx3f.css';
import '../../css/m/mvvcrkavd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="xws5h1bsj"/><path class="lgjxgacqa"/><path class="r4j_ydx3f"/><path class="mvvcrkavd"/></g>`,
		"fallback": "fmicon:like-dislike-broken",
	});
}

export default Component;
