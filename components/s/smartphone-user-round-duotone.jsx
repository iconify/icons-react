import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lk8hfxbzs.css';
import '../../css/g/g07lueb4z.css';
import '../../css/k/kjpdthdyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lk8hfxbzs"/><path class="g07lueb4z"/><path class="kjpdthdyl"/></g>`,
		"fallback": "lucide-extended:smartphone-user-round-duotone",
	});
}

export default Component;
