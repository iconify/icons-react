import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nbj9h_znk.css';
import '../../css/v/vozbzac0v.css';
import '../../css/s/s0z7tdbcu.css';
import '../../css/s/sbnzdzbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="nbj9h_znk"/><path class="vozbzac0v wm-k"/><path class="s0z7tdbcu wm-a"/><path class="sbnzdzbbh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:person-running",
	});
}

export default Component;
