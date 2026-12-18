import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oqdxdpjwb.css';
import '../../css/o/onnztyb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oqdxdpjwb"/><path class="onnztyb1b"/></g>`,
		"fallback": "biskit:stop-hexagon",
	});
}

export default Component;
