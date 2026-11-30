import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e96rkmbdh.css';
import '../../css/p/p645q68my.css';
import '../../css/a/avl7mkssj.css';
import '../../css/m/m-ykjcb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e96rkmbdh"/><path class="p645q68my"/><path class="e96rkmbdh"/><path class="p645q68my"/><path class="avl7mkssj"/><path class="m-ykjcb4b"/></g>`,
		"fallback": "kineticons:can-duotone",
	});
}

export default Component;
