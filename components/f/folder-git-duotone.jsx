import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdre5g_ef.css';
import '../../css/w/wkmt2ih6e.css';
import '../../css/c/cu7219brq.css';
import '../../css/y/ypqyp4b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vdre5g_ef"/><path class="wkmt2ih6e"/><path class="vdre5g_ef"/><path class="cu7219brq"/><path class="ypqyp4b8x"/></g>`,
		"fallback": "kineticons:folder-git-duotone",
	});
}

export default Component;
