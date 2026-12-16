import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/twerk8aqr.css';
import '../../css/t/t_c7-o02m.css';
import '../../css/s/s56m9tbad.css';
import '../../css/k/k00i_npok.css';
import '../../css/p/pov2u4kys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="twerk8aqr wm-k"/><path class="t_c7-o02m wm-a"/><path class="s56m9tbad"/><path class="k00i_npok"/><path class="pov2u4kys wm-s"/></g>`,
		"fallback": "withicons-bauhaus:hospital-bed",
	});
}

export default Component;
