import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/u/uqw1925ea.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/iq8o3jbrz.css';
import '../../css/r/rd4gb0y1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="uqw1925ea"/><g class="n52mgrb1s"><path class="iq8o3jbrz"/><path class="rd4gb0y1p"/></g></g>`,
		"fallback": "fmicon:receipt-add-twotone",
	});
}

export default Component;
