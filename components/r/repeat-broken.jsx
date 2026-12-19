import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/kfrj2f5go.css';
import '../../css/m/m0hex1bdv.css';
import '../../css/l/laem-9b3v.css';
import '../../css/t/th9qmlkbb.css';
import '../../css/n/nh7y2vbus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="kfrj2f5go"/><path class="m0hex1bdv"/><path class="laem-9b3v"/><path class="th9qmlkbb"/><path class="nh7y2vbus"/></g>`,
		"fallback": "fmicon:repeat-broken",
	});
}

export default Component;
