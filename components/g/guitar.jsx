import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wgyb1hv4a.css';
import '../../css/n/nq9b9qy5k.css';
import '../../css/q/q7va99bjs.css';
import '../../css/s/ssytqxbpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wgyb1hv4a"/><path class="nq9b9qy5k wm-shine"/><path class="q7va99bjs wm-k"/><path class="ssytqxbpu wm-a"/></g>`,
		"fallback": "withicons-kawaii:guitar",
	});
}

export default Component;
