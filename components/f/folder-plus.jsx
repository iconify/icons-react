import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ni34s9b2e.css';
import '../../css/n/n5cpobb7l.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ni34s9b2e"/><path class="n5cpobb7l"/></g>`,
		"fallback": "kubai-duotone:folder-plus",
	});
}

export default Component;
