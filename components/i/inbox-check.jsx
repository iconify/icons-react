import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p37xhb2ss.css';
import '../../css/t/t3k0kkbyj.css';
import '../../css/m/mtekkxbnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p37xhb2ss"/><path class="t3k0kkbyj"/><path class="mtekkxbnm"/></g>`,
		"fallback": "biskit:inbox-check",
	});
}

export default Component;
