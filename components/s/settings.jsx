import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mfnvbxnjn.css';
import '../../css/h/hx7dd2h9s.css';
import '../../css/d/dpomrj67y.css';
import '../../css/y/y-4t7bbmf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="mfnvbxnjn"/><path class="hx7dd2h9s wm-shine"/><path class="dpomrj67y wm-k"/><path class="wm-a y-4t7bbmf"/></g>`,
		"fallback": "withicons-kawaii:settings",
	});
}

export default Component;
