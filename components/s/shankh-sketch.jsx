import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/ln7ucxp_f.css';
import '../../css/w/wpw6db3th.css';
import '../../css/a/atk3e114q.css';
import '../../css/f/fbn_znb2g.css';
import '../../css/n/ns8nk_buc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ln7ucxp_f wm-a"/><path class="wm-k wpw6db3th"/><path class="atk3e114q wm-k"/><path class="fbn_znb2g wm-a"/><path class="ns8nk_buc wm-k"/></g>`,
		"fallback": "withicons:shankh-sketch",
	});
}

export default Component;
