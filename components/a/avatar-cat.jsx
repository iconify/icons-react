import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u0v0obbvx.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/k/koh70bc1k.css';
import '../../css/x/xwbgib9tn.css';
import '../../css/y/ydxa11bjo.css';
import '../../css/d/d88nyzisv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="u0v0obbvx"/><path class="kn21p-bsc"/><path class="koh70bc1k wm-shine"/><path class="wm-k xwbgib9tn"/><path class="wm-a ydxa11bjo"/><path class="d88nyzisv wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-cat",
	});
}

export default Component;
