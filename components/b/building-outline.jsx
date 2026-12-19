import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mqk6xkhed.css';
import '../../css/w/wj28vfqzw.css';
import '../../css/e/e1m3h0b3s.css';
import '../../css/d/dy2sgccya.css';
import '../../css/i/iod7-tb8a.css';
import '../../css/c/cw4qerbfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mqk6xkhed"/><path class="wj28vfqzw"/><path class="e1m3h0b3s"/><path class="dy2sgccya"/><path class="iod7-tb8a"/><path class="cw4qerbfc"/></g>`,
		"fallback": "fmicon:building-outline",
	});
}

export default Component;
