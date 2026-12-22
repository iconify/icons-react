import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mgq4vebil.css';
import '../../css/o/owcrvxbsm.css';
import '../../css/w/w14jt1bbi.css';
import '../../css/u/un3d2ob5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mgq4vebil"/><path class="owcrvxbsm"/><path class="w14jt1bbi"/><path class="un3d2ob5e"/></g>`,
		"fallback": "lucide-extended:message-circle-reply-duotone",
	});
}

export default Component;
