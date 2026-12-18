import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/m/m-hh-gbwn.css';
import '../../css/x/xxd3wlb-g.css';
import '../../css/r/rwqpnkb_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xxuwh5b6a"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="m-hh-gbwn"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="xxd3wlb-g"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="rwqpnkb_w"/></g>`,
		"fallback": "kubai-line:bell-circle",
	});
}

export default Component;
