import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bsldfolwb.css';
import '../../css/m/mlljlwbaw.css';
import '../../css/w/w-_wbdblr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bsldfolwb"/><path class="mlljlwbaw"/><path clip-rule="evenodd" class="w-_wbdblr"/></g>`,
		"fallback": "lucide-extended:card-sim-duotone",
	});
}

export default Component;
