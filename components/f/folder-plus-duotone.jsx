import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdre5g_ef.css';
import '../../css/t/t0-mwc0xy.css';
import '../../css/z/zka_zabrc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vdre5g_ef"/><path class="t0-mwc0xy"/><path class="zka_zabrc"/><path class="vdre5g_ef"/></g>`,
		"fallback": "kineticons:folder-plus-duotone",
	});
}

export default Component;
