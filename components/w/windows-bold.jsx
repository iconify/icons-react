import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/w/wtjz-d_yy.css';
import '../../css/n/nv1u3oyjh.css';
import '../../css/v/vmwa-wh0i.css';
import '../../css/m/mog903bhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="wtjz-d_yy"/><path class="nv1u3oyjh"/><path class="vmwa-wh0i"/><path class="mog903bhm"/></g>`,
		"fallback": "fmicon:windows-bold",
	});
}

export default Component;
