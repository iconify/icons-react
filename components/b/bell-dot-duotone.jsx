import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qez0dbbfu.css';
import '../../css/w/wsctirbvr.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/z/zi52l2bkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qez0dbbfu"/><path class="wsctirbvr"/><path class="cya2h9bxi"/><path class="zi52l2bkp"/><path class="wsctirbvr"/></g>`,
		"fallback": "kineticons:bell-dot-duotone",
	});
}

export default Component;
