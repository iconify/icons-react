import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u3wn5_whc.css';
import '../../css/b/b1n6j1bss.css';
import '../../css/t/to27sp9po.css';
import '../../css/l/llantabjw.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="u3wn5_whc"/><path class="b1n6j1bss wm-shine"/><path class="to27sp9po wm-k"/><path class="llantabjw wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:fish",
	});
}

export default Component;
