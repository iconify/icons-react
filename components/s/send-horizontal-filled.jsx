import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lndwa9b9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lndwa9b9o"/>`,
		"fallback": "lucide-extended:send-horizontal-filled",
	});
}

export default Component;
