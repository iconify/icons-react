import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z6hddpbhy.css';
import '../../css/j/j5dz1gcol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z6hddpbhy"/><path class="j5dz1gcol"/></g>`,
		"fallback": "kubai-line:currency-yuan",
	});
}

export default Component;
