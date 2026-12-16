import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u0qa14b2r.css';
import '../../css/y/ylv42s_xk.css';
import '../../css/a/akdky2a5d.css';
import '../../css/q/q8a2gxbwb.css';
import '../../css/s/saaqdabje.css';
import '../../css/d/d8cj08b7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="u0qa14b2r"/><path class="wm-shine ylv42s_xk"/><path class="akdky2a5d wm-k"/><path class="q8a2gxbwb wm-a"/><path class="saaqdabje wm-s"/><path class="d8cj08b7n wm-deco"/></g>`,
		"fallback": "withicons-kawaii:satellite",
	});
}

export default Component;
