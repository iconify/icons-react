import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xy30-cc7s.css';
import '../../css/g/guuf6obrf.css';
import '../../css/p/pc_dvkbde.css';
import '../../css/v/vf-ivx0hn.css';
import '../../css/s/scue30bfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xy30-cc7s"/><path class="guuf6obrf"/><path class="pc_dvkbde"/><path class="vf-ivx0hn"/><path class="scue30bfp"/></g>`,
		"fallback": "kubai-line:ladybug",
	});
}

export default Component;
