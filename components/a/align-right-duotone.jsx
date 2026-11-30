import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ctlqqabod.css';
import '../../css/j/ja6bln00g.css';
import '../../css/s/svoof1-kc.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/g/gtgd75byf.css';
import '../../css/v/vzsbxy3cw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ctlqqabod"/><path class="ja6bln00g"/><path class="svoof1-kc"/><path class="t_l-p1bke"/><path class="gtgd75byf"/><path class="vzsbxy3cw"/></g>`,
		"fallback": "kineticons:align-right-duotone",
	});
}

export default Component;
