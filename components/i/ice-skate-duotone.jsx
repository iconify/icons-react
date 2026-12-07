import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bdtzdnbgt.css';
import '../../css/s/s5m3_wgyn.css';
import '../../css/i/iyj065pyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bdtzdnbgt"/><path class="s5m3_wgyn"/><path class="iyj065pyo"/></g>`,
		"fallback": "lucide-extended:ice-skate-duotone",
	});
}

export default Component;
