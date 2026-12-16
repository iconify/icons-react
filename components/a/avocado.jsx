import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u67tqacox.css';
import '../../css/p/pu-ed-b-h.css';
import '../../css/v/vqhcrfb3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="u67tqacox"/><path class="pu-ed-b-h"/><path class="vqhcrfb3i"/></g>`,
		"fallback": "withicons-bauhaus:avocado",
	});
}

export default Component;
