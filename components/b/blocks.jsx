import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/khz2fmbmi.css';
import '../../css/a/al3qeplbw.css';
import '../../css/c/cpu_9fagx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="khz2fmbmi"/><path class="al3qeplbw"/><path class="cpu_9fagx"/></g>`,
		"fallback": "kubai-line:blocks",
	});
}

export default Component;
