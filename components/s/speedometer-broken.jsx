import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/ish849b4t.css';
import '../../css/m/m5sxvdvfc.css';
import '../../css/k/k4cd9qbmf.css';
import '../../css/a/a-e7nm5ri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ish849b4t"/><path class="m5sxvdvfc"/><path class="k4cd9qbmf"/><path class="a-e7nm5ri"/></g>`,
		"fallback": "fmicon:speedometer-broken",
	});
}

export default Component;
