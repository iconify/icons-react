import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/schz7hwal.css';
import '../../css/k/kjl36sytw.css';
import '../../css/y/ye5vtqb_e.css';
import '../../css/e/e-y1m0oan.css';
import '../../css/k/ktvp9qb_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="schz7hwal wm-k"/><path class="kjl36sytw wm-a"/><path class="wm-shadow ye5vtqb_e"/><path class="e-y1m0oan wm-k"/><path class="ktvp9qb_z wm-a"/></g>`,
		"fallback": "withicons:pear-engrave",
	});
}

export default Component;
