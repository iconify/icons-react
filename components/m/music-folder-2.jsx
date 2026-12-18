import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o98yi4blv.css';
import '../../css/m/mw8sxuzxw.css';
import '../../css/n/nd1nxdwvb.css';
import '../../css/o/olxsfdbxr.css';
import '../../css/j/jo7nwwglp.css';
import '../../css/e/e55vx8b_t.css';
import '../../css/n/nlwht0bsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o98yi4blv"/><path class="mw8sxuzxw"/><path class="nd1nxdwvb"/><path class="olxsfdbxr"/><path class="jo7nwwglp"/><path class="e55vx8b_t"/><path class="nlwht0bsd"/></g>`,
		"fallback": "biskit:music-folder-2",
	});
}

export default Component;
