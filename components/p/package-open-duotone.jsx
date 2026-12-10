import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y03dgbj_f.css';
import '../../css/g/gyx_ubb3r.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y03dgbj_f"/><path class="gyx_ubb3r"/></g>`,
		"fallback": "pullo:package-open-duotone",
	});
}

export default Component;
