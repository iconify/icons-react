import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/ac75jxb9p.css';
import '../../css/x/xupy__brv.css';
import '../../css/y/yvvqmn1bp.css';
import '../../css/v/vskrasb6c.css';
import '../../css/k/k0nbqosed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ac75jxb9p wm-k"/><path class="wm-k xupy__brv"/><path class="wm-k yvvqmn1bp"/><path class="vskrasb6c wm-k"/><path class="k0nbqosed wm-shine"/></g>`,
		"fallback": "withicons-anime:arrow-big-right",
	});
}

export default Component;
