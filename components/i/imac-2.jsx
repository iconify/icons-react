import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t29q428rg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t29q428rg"/>`,
		"fallback": "qingicon:imac-2",
	});
}

export default Component;
