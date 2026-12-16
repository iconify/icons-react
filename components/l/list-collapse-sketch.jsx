import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kqux5sbjm.css';
import '../../css/q/qlmb1_b3i.css';
import '../../css/e/e_x9r9biz.css';
import '../../css/r/rt9c6cczs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="kqux5sbjm wm-k"/><path class="qlmb1_b3i wm-a"/><path class="e_x9r9biz wm-k"/><path class="rt9c6cczs wm-a"/></g>`,
		"fallback": "withicons:list-collapse-sketch",
	});
}

export default Component;
