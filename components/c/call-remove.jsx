import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/d/d16e0nfcp.css';
import '../../css/l/ld36lsbpn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><path class="d16e0nfcp"/><path class="ld36lsbpn"/></g>`,
		"fallback": "fmicon:call-remove",
	});
}

export default Component;
