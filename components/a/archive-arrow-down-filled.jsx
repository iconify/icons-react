import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gd1k4rbqr.css';
import '../../css/h/h8o_l4bqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="gd1k4rbqr"/><path class="h8o_l4bqk"/>`,
		"fallback": "lucide-extended:archive-arrow-down-filled",
	});
}

export default Component;
