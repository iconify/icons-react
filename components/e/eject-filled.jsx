import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gpj7o9s_h.css';
import '../../css/f/fy5awrtdb.css';
import '../../css/x/x2rv6h_5o.css';
import '../../css/x/xnu1iwbty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gpj7o9s_h"/><path class="fy5awrtdb"/><path class="x2rv6h_5o"/><path class="xnu1iwbty"/></g>`,
		"fallback": "kineticons:eject-filled",
	});
}

export default Component;
