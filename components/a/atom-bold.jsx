import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fku3ywbry.css';
import '../../css/x/xh_05fbni.css';
import '../../css/m/mb2g1pauv.css';
import '../../css/x/x4cifiayq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fku3ywbry"/><path class="xh_05fbni"/><path class="mb2g1pauv"/><path class="x4cifiayq"/></g>`,
		"fallback": "fmicon:atom-bold",
	});
}

export default Component;
