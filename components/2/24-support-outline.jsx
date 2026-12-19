import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k6vkg5dsh.css';
import '../../css/a/asrgn2fxs.css';
import '../../css/s/sact8nbpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k6vkg5dsh"/><path class="asrgn2fxs"/><path class="sact8nbpg"/></g>`,
		"fallback": "fmicon:24-support-outline",
	});
}

export default Component;
