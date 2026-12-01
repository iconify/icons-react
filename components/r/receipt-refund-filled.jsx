import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/it2eqdbdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="it2eqdbdo"/>`,
		"fallback": "tabler:receipt-refund-filled",
	});
}

export default Component;
