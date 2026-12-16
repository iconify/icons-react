import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/npc3kcc_g.css';
import '../../css/x/x8j45_s5h.css';
import '../../css/s/sx60i1-5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="npc3kcc_g"/><path class="x8j45_s5h"/><path class="sx60i1-5q"/></g>`,
		"fallback": "withicons-bauhaus:folder-git",
	});
}

export default Component;
