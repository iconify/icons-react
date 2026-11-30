import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mwqr4kgso.css';
import '../../css/f/f0y2g3sqv.css';
import '../../css/n/n4eezms0t.css';
import '../../css/i/ijzyfjb4y.css';
import '../../css/i/is8hrv_5d.css';
import '../../css/y/ychbm3b6s.css';
import '../../css/w/wneoubc6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mwqr4kgso"/><path class="f0y2g3sqv"/><path class="n4eezms0t"/><path class="ijzyfjb4y"/><path class="is8hrv_5d"/><path class="ychbm3b6s"/><path class="wneoubc6n"/></g>`,
		"fallback": "kineticons:soup-filled",
	});
}

export default Component;
