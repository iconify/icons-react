import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dqv9ok9vz.css';
import '../../css/g/g8d9oabzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dqv9ok9vz"/><path class="g8d9oabzq"/></g>`,
		"fallback": "kubai-line:squares-exclude",
	});
}

export default Component;
