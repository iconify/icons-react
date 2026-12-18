import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rfxq6-bpy.css';
import '../../css/k/k8_-1abwd.css';
import '../../css/f/f5c5ogz9s.css';
import '../../css/x/xk8xpbhfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rfxq6-bpy"/><path class="k8_-1abwd"/><path class="f5c5ogz9s"/><path class="xk8xpbhfc"/></g>`,
		"fallback": "kubai-line:network",
	});
}

export default Component;
