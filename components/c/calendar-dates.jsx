import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bx4wehv7l.css';
import '../../css/q/qcu30kbmv.css';
import '../../css/j/jmvv3kbnk.css';
import '../../css/w/wvzc_p4ki.css';
import '../../css/i/i1g1qkwrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="bx4wehv7l"/><path class="qcu30kbmv wm-shine"/><path class="jmvv3kbnk wm-k"/><path class="wm-a wvzc_p4ki"/><path class="i1g1qkwrt wm-deco"/></g>`,
		"fallback": "withicons-kawaii:calendar-dates",
	});
}

export default Component;
