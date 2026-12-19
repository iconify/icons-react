import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mirw1lbyi.css';
import '../../css/p/pb_gkvb_t.css';
import '../../css/o/osay2ob1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mirw1lbyi"/><path class="pb_gkvb_t"/><path class="osay2ob1t"/></g>`,
		"fallback": "fmicon:colorfilter-bold",
	});
}

export default Component;
