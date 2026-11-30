import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/l/ld4g2d0-h.css';
import '../../css/b/bkyqksb_v.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="ld4g2d0-h"/><path class="bkyqksb_v"/></g>`,
		"fallback": "kubai-duotone:pause",
	});
}

export default Component;
