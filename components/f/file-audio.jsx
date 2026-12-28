import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/g/gp-25c_gb.css';
import '../../css/o/oeyi3sbhz.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="gp-25c_gb"/><path class="oeyi3sbhz"/></g>`,
		"fallback": "kubai-duotone:file-audio",
	});
}

export default Component;
