import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jsgju41wa.css';
import '../../css/g/gm4-9d74a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jsgju41wa"/><path class="gm4-9d74a"/></g>`,
		"fallback": "kubai-duotone:ring-light",
	});
}

export default Component;
