import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lm0hvyb3v.css';
import '../../css/u/u053xpb7b.css';
import '../../css/v/vuf6r5ugf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lm0hvyb3v wm-k"/><path class="u053xpb7b wm-shine"/><path class="vuf6r5ugf wm-shine"/></g>`,
		"fallback": "withicons-lunar:folder-input",
	});
}

export default Component;
