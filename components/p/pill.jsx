import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ym7m3dgcp.css';
import '../../css/y/yf3a0tbnj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ym7m3dgcp"/><path class="yf3a0tbnj"/></g>`,
		"fallback": "kubai-line:pill",
	});
}

export default Component;
