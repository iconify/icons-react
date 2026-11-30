import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vm42qrblu.css';
import '../../css/f/f1zsc8cgk.css';
import '../../css/n/n2ulyl8ym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vm42qrblu"/><path class="f1zsc8cgk"/><path class="n2ulyl8ym"/></g>`,
		"fallback": "kubai-line:folder-network",
	});
}

export default Component;
