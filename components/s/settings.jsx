import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sx-_ebbnh.css';
import '../../css/b/bw3ps85mu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sx-_ebbnh"/><path class="bw3ps85mu"/></g>`,
		"fallback": "biskit:settings",
	});
}

export default Component;
