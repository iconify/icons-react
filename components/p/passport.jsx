import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l46--2agk.css';
import '../../css/c/cpkugg5ma.css';
import '../../css/u/u_h285zul.css';
import '../../css/a/a88d9n10m.css';
import '../../css/z/zm_qhjb2v.css';
import '../../css/p/p1pntkvnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="l46--2agk"/><path class="cpkugg5ma"/><path class="u_h285zul wm-shine"/><path class="a88d9n10m wm-k"/><path class="wm-a zm_qhjb2v"/><path class="p1pntkvnd wm-deco"/></g>`,
		"fallback": "withicons-kawaii:passport",
	});
}

export default Component;
