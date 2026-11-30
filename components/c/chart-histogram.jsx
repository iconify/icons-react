import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfogu9d9b.css';
import '../../css/t/t8bvnkb9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cfogu9d9b"/><path class="t8bvnkb9m"/></g>`,
		"fallback": "kubai-line:chart-histogram",
	});
}

export default Component;
