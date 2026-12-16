import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e6qxinbke.css';
import '../../css/v/v2y8rabcl.css';
import '../../css/n/nn0cr4f_a.css';
import '../../css/q/qt6_uu2re.css';
import '../../css/i/ihedwqblc.css';
import '../../css/u/uavvuxbfd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="e6qxinbke wm-shadow"/><path class="v2y8rabcl"/><path class="nn0cr4f_a"/><path class="qt6_uu2re"/><path class="ihedwqblc"/><path class="uavvuxbfd"/></g>`,
		"fallback": "withicons-retro:folder-output",
	});
}

export default Component;
