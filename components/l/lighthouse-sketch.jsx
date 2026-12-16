import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/irmob5biq.css';
import '../../css/e/ey2qh3bsf.css';
import '../../css/e/el73uac6n.css';
import '../../css/o/ojfie5dcv.css';
import '../../css/o/oe8s5xbbc.css';
import '../../css/l/lg5ib7b6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="irmob5biq wm-k"/><path class="ey2qh3bsf wm-a"/><path class="el73uac6n wm-s"/><path class="ojfie5dcv wm-k"/><path class="oe8s5xbbc wm-a"/><path class="lg5ib7b6y wm-s"/></g>`,
		"fallback": "withicons:lighthouse-sketch",
	});
}

export default Component;
