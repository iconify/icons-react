import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tx-6czbui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tx-6czbui"/>`,
		"fallback": "qingicon:char-letter-j",
	});
}

export default Component;
