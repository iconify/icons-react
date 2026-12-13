import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f82x43skq.css';
import '../../css/y/ylu9d4bns.css';
import '../../css/r/rsa-u157u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f82x43skq"/><path class="ylu9d4bns"/><path class="rsa-u157u"/></g>`,
		"fallback": "lucide-extended:mountain-snow-duotone",
	});
}

export default Component;
