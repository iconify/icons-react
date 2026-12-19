import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/a/av-7e4bnr.css';
import '../../css/k/kcafo7bfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="av-7e4bnr"/><path class="kcafo7bfk"/></g>`,
		"fallback": "fmicon:wanchain-wan-2-twotone",
	});
}

export default Component;
