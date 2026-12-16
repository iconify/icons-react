import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ipiih6brt.css';
import '../../css/r/rdywmtbvj.css';
import '../../css/w/wegbnabgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ipiih6brt wm-k"/><path class="rdywmtbvj wm-a"/><path class="wegbnabgq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:refresh",
	});
}

export default Component;
