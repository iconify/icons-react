import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/l_1bgzbyu.css';
import '../../css/f/f45djb06t.css';
import '../../css/i/i2p61i-lw.css';
import '../../css/d/dlj8z8jpr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="l_1bgzbyu"/><path class="f45djb06t"/><path class="i2p61i-lw"/><path class="dlj8z8jpr"/></g>`,
		"fallback": "fmicon:ftx-token-ftt",
	});
}

export default Component;
