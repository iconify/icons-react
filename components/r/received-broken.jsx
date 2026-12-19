import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/p0rryubjb.css';
import '../../css/o/o1hh-eb-k.css';
import '../../css/h/hs-r44b0c.css';
import '../../css/i/imfoshban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="p0rryubjb"/><path class="o1hh-eb-k"/><path class="hs-r44b0c"/><path class="imfoshban"/></g>`,
		"fallback": "fmicon:received-broken",
	});
}

export default Component;
