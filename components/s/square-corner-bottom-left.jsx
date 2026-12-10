import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l1t82hbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l1t82hbwd"/>`,
		"fallback": "tabler:square-corner-bottom-left",
	});
}

export default Component;
