import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l39lgebrn.css';
import '../../css/x/xrh1mjbdp.css';
import '../../css/i/ivhp04s8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l39lgebrn"/><path class="xrh1mjbdp"/><path class="ivhp04s8x"/></g>`,
		"fallback": "lucide-extended:hands-folded-duotone",
	});
}

export default Component;
