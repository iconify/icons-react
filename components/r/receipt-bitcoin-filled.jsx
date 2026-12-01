import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xie5v2bxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xie5v2bxq"/>`,
		"fallback": "tabler:receipt-bitcoin-filled",
	});
}

export default Component;
