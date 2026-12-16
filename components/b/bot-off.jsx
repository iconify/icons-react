import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iy4kf9bde.css';
import '../../css/y/y-bojvdhe.css';
import '../../css/x/xutyejeym.css';
import '../../css/y/ygw9s1x9x.css';
import '../../css/j/jxbnhnb6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="iy4kf9bde"/><path class="wm-shine y-bojvdhe"/><path class="wm-k xutyejeym"/><path class="wm-a ygw9s1x9x"/><path class="jxbnhnb6d wm-s"/></g>`,
		"fallback": "withicons-kawaii:bot-off",
	});
}

export default Component;
