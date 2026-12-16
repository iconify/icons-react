import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jbc13cctw.css';
import '../../css/l/ldco8djsu.css';
import '../../css/d/dfq58ibyb.css';
import '../../css/b/b1qahmb_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="jbc13cctw"/><path class="ldco8djsu wm-shine"/><path class="dfq58ibyb wm-k"/><path class="b1qahmb_n wm-a"/></g>`,
		"fallback": "withicons-kawaii:globe",
	});
}

export default Component;
