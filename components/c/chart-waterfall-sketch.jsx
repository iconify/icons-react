import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y-n35-gby.css';
import '../../css/m/muc_h28_z.css';
import '../../css/u/u-37sc8wv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-a y-n35-gby"/><path class="muc_h28_z wm-k"/><path class="u-37sc8wv wm-a"/></g>`,
		"fallback": "withicons:chart-waterfall-sketch",
	});
}

export default Component;
