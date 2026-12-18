import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wychwvbfb.css';
import '../../css/i/i9zexcbqk.css';
import '../../css/c/cxdwhvbbb.css';
import '../../css/a/a92o76wzm.css';
import '../../css/r/rm8-subbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wychwvbfb"/><path class="i9zexcbqk"/><path class="cxdwhvbbb"/><path class="a92o76wzm"/><path class="rm8-subbb"/></g>`,
		"fallback": "biskit:indent-decrease",
	});
}

export default Component;
