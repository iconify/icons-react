import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g0i02ub4c.css';
import '../../css/y/ylrsvtbio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="g0i02ub4c"/><path class="ylrsvtbio"/>`,
		"fallback": "lucide-extended:nut-off-filled",
	});
}

export default Component;
