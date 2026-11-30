import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pno-gxlxi.css';
import '../../css/s/slcr1fbxk.css';
import '../../css/q/q0ui38b1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="pno-gxlxi"><rect class="slcr1fbxk"/><path class="q0ui38b1q"/></g>`,
		"fallback": "kineticons:model-context-protocol-logo-duotone",
	});
}

export default Component;
