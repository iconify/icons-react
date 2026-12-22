import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/winswachv.css';
import '../../css/d/dv-8u_pru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="winswachv"/><path class="dv-8u_pru"/>`,
		"fallback": "lucide-extended:circles-small-filled",
	});
}

export default Component;
