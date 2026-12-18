import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fyzxgbbwv.css';
import '../../css/o/o2ts8p82p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fyzxgbbwv"/><path class="o2ts8p82p"/></g>`,
		"fallback": "kubai-line:forward",
	});
}

export default Component;
