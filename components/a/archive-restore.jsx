import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gs_89hbvf.css';
import '../../css/w/w4jng1hze.css';
import '../../css/l/lf2d9ybrh.css';
import '../../css/b/beq2e-ask.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gs_89hbvf"/><path class="w4jng1hze"/><path class="lf2d9ybrh"/><path class="beq2e-ask"/></g>`,
		"fallback": "matita:archive-restore",
	});
}

export default Component;
