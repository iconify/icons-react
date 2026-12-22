import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xls0r_81i.css';
import '../../css/h/hx7pcrbbz.css';
import '../../css/q/q9-oiab3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xls0r_81i"/><path class="hx7pcrbbz"/><path class="q9-oiab3d"/></g>`,
		"fallback": "lucide-extended:smartphone-nfc-duotone",
	});
}

export default Component;
