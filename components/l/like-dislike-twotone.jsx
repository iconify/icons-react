import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xws5h1bsj.css';
import '../../css/x/x1vobd46n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/g/g-e1-h_vp.css';
import '../../css/z/zksozc80q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="xws5h1bsj"/><path class="x1vobd46n"/><g class="n52mgrb1s"><path class="g-e1-h_vp"/><path class="zksozc80q"/></g></g>`,
		"fallback": "fmicon:like-dislike-twotone",
	});
}

export default Component;
