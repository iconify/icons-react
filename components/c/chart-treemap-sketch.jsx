import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/o4wmfpy-e.css';
import '../../css/c/c5lyhc1an.css';
import '../../css/w/we0b6jb_h.css';
import '../../css/i/ils9q-i1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="o4wmfpy-e"/><path class="c5lyhc1an wm-a"/><path class="we0b6jb_h wm-k"/><path class="ils9q-i1r wm-a"/></g>`,
		"fallback": "withicons:chart-treemap-sketch",
	});
}

export default Component;
