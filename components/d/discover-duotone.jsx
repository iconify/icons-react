import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/sbztfyb-p.css';
import '../../css/f/f1hwuwhil.css';
import '../../css/j/jq4n7kbuo.css';
import '../../css/g/g_9z3j86y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="sbztfyb-p"/><path class="f1hwuwhil"/></g><path class="jq4n7kbuo"/><path class="g_9z3j86y"/></g>`,
		"fallback": "fmicon:discover-duotone",
	});
}

export default Component;
