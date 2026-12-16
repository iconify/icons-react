import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ax5h1fbhg.css';
import '../../css/m/mv_0q38gk.css';
import '../../css/w/wo2ogyeoi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ax5h1fbhg wm-k"/><path class="mv_0q38gk wm-a"/><path class="wo2ogyeoi"/></g>`,
		"fallback": "withicons-bauhaus:lamp-ceiling",
	});
}

export default Component;
