import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jhoflvbjf.css';
import '../../css/p/p-56zs5fb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jhoflvbjf"/><path class="p-56zs5fb"/></g>`,
		"fallback": "kubai-line:sort",
	});
}

export default Component;
