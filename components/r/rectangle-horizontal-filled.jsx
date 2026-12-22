import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/usp-d32lq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="usp-d32lq"/>`,
		"fallback": "lucide-extended:rectangle-horizontal-filled",
	});
}

export default Component;
