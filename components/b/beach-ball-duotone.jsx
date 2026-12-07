import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jrp2xebmc.css';
import '../../css/g/gx35_lbkf.css';
import '../../css/m/m0t8e2beh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jrp2xebmc"/><path class="gx35_lbkf"/><path class="m0t8e2beh"/></g>`,
		"fallback": "lucide-extended:beach-ball-duotone",
	});
}

export default Component;
