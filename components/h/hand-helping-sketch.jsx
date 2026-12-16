import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e3fb8j8qe.css';
import '../../css/g/gnqcu-c3o.css';
import '../../css/h/h8i61acru.css';
import '../../css/b/bxiqlnban.css';
import '../../css/h/hd530qb9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="e3fb8j8qe"/><path class="gnqcu-c3o wm-k"/><path class="h8i61acru wm-a"/><path class="bxiqlnban wm-k"/><path class="hd530qb9b wm-a"/></g>`,
		"fallback": "withicons:hand-helping-sketch",
	});
}

export default Component;
