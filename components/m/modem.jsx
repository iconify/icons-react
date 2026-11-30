import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/te7x-cors.css';
import '../../css/s/s_yof_rks.css';
import '../../css/f/f60a2-zrm.css';
import '../../css/b/b91vdzb1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="te7x-cors"/><path class="s_yof_rks"/><path class="f60a2-zrm"/><path class="b91vdzb1v"/></g>`,
		"fallback": "kubai-line:modem",
	});
}

export default Component;
