import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ug6l5hbun.css';
import '../../css/h/hfe-57rvs.css';
import '../../css/r/riix_db4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ug6l5hbun"/><path class="hfe-57rvs"/><path class="riix_db4t"/></g>`,
		"fallback": "kineticons:carton-duotone",
	});
}

export default Component;
