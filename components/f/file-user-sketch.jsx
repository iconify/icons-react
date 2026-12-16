import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e08v-zbcy.css';
import '../../css/g/g20grjb1d.css';
import '../../css/d/d9aa63bvl.css';
import '../../css/u/uq-kb3bok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="e08v-zbcy"/><path class="g20grjb1d wm-a"/><path class="d9aa63bvl wm-k"/><path class="uq-kb3bok wm-a"/></g>`,
		"fallback": "withicons:file-user-sketch",
	});
}

export default Component;
