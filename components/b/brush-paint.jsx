import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t4ouqm-1w.css';
import '../../css/o/o01uhgb2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t4ouqm-1w"/><path class="o01uhgb2c"/></g>`,
		"fallback": "tabler:brush-paint",
	});
}

export default Component;
