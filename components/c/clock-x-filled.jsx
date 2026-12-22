import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w2_x3qbgd.css';
import '../../css/h/hiszw8brf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="w2_x3qbgd"/><path class="hiszw8brf"/>`,
		"fallback": "lucide-extended:clock-x-filled",
	});
}

export default Component;
