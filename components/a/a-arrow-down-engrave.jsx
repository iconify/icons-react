import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x-a2xpm2g.css';
import '../../css/n/nta5ck_hv.css';
import '../../css/k/kqi73pblv.css';
import '../../css/m/mbqlp1w6k.css';
import '../../css/l/l9qpd0bsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k x-a2xpm2g"/><path class="nta5ck_hv wm-a"/><path class="kqi73pblv wm-shadow"/><path class="mbqlp1w6k wm-k"/><path class="l9qpd0bsa wm-a"/></g>`,
		"fallback": "withicons:a-arrow-down-engrave",
	});
}

export default Component;
