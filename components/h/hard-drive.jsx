import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkdeksfep.css';
import '../../css/z/zd0ot_bhl.css';
import '../../css/w/wpabagdom.css';
import '../../css/p/psu6kcc7g.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zkdeksfep"/><path class="zd0ot_bhl"/><path class="wpabagdom"/><path class="psu6kcc7g"/></g>`,
		"fallback": "kubai-duotone:hard-drive",
	});
}

export default Component;
