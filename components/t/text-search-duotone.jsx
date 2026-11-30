import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/k/k_vfb7aeb.css';
import '../../css/n/njonsjbwu.css';
import '../../css/p/pxmgdsbrx.css';
import '../../css/c/ca01lm7tt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="t_l-p1bke"/><path class="k_vfb7aeb"/><path class="njonsjbwu"/><path class="pxmgdsbrx"/><path class="ca01lm7tt"/></g>`,
		"fallback": "kineticons:text-search-duotone",
	});
}

export default Component;
