import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/sz0q9bvzi.css';
import '../../css/p/pm76dab1e.css';
import '../../css/z/z9m8cbcbl.css';
import '../../css/f/fxw2h8mqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="sz0q9bvzi wm-a"/><path class="pm76dab1e wm-a"/><path class="wm-k z9m8cbcbl"/><path class="fxw2h8mqu wm-k"/></g>`,
		"fallback": "withicons:chart-network-sketch",
	});
}

export default Component;
