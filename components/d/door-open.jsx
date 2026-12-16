import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fdxuutbbt.css';
import '../../css/x/xho6rip8o.css';
import '../../css/i/iql0ebcff.css';
import '../../css/g/g3q_0t0zt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fdxuutbbt"/><path class="wm-shine xho6rip8o"/><path class="iql0ebcff wm-k"/><path class="g3q_0t0zt wm-a"/></g>`,
		"fallback": "withicons-kawaii:door-open",
	});
}

export default Component;
