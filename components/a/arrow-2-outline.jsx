import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e0q04sbib.css';
import '../../css/v/v5zicvdvb.css';
import '../../css/x/xutk-utpu.css';
import '../../css/l/lymce1sds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e0q04sbib"/><path class="v5zicvdvb"/><path class="xutk-utpu"/><path class="lymce1sds"/></g>`,
		"fallback": "fmicon:arrow-2-outline",
	});
}

export default Component;
