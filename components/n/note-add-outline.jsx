import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w_w7ctb7a.css';
import '../../css/b/bvdvtvwkq.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/h/h9tbi_b_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w_w7ctb7a"/><path class="bvdvtvwkq"/><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="h9tbi_b_u"/></g>`,
		"fallback": "fmicon:note-add-outline",
	});
}

export default Component;
