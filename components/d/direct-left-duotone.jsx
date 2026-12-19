import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yvnkuyh_e.css';
import '../../css/g/gp1fsgbay.css';
import '../../css/i/ipa2pcbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yvnkuyh_e"/><path class="gp1fsgbay"/></g><path class="ipa2pcbxa"/></g>`,
		"fallback": "fmicon:direct-left-duotone",
	});
}

export default Component;
