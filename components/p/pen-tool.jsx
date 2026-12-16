import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cq79q9b6z.css';
import '../../css/f/flda1zb7r.css';
import '../../css/g/guur3fb5n.css';
import '../../css/f/f9blitbww.css';
import '../../css/w/wpttu_u2a.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="cq79q9b6z"/><path class="flda1zb7r"/><path class="guur3fb5n wm-shine"/><path class="f9blitbww wm-k"/><path class="wm-a wpttu_u2a"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:pen-tool",
	});
}

export default Component;
