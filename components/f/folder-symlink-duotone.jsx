import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/topcywbuo.css';
import '../../css/u/utu_o_b1a.css';
import '../../css/z/zx7cympeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="topcywbuo"/><path class="utu_o_b1a"/><path class="zx7cympeo"/></g>`,
		"fallback": "kineticons:folder-symlink-duotone",
	});
}

export default Component;
