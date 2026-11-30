import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tr961_gcx.css';
import '../../css/g/g_bv09j_a.css';
import '../../css/n/n8bl5rbmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tr961_gcx"/><path class="g_bv09j_a"/><path class="n8bl5rbmg"/></g>`,
		"fallback": "kubai-line:badge-alert",
	});
}

export default Component;
