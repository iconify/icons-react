import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dxcm5ccro.css';
import '../../css/p/p7d7lmb4t.css';
import '../../css/e/ed9p74z8i.css';
import '../../css/u/uzg0ddjea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dxcm5ccro"/><path class="p7d7lmb4t"/><path class="ed9p74z8i"/><path class="uzg0ddjea"/></g>`,
		"fallback": "fmicon:icon-icx-twotone",
	});
}

export default Component;
