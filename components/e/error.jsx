import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/llwz8-bva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="llwz8-bva"/>`,
		"fallback": "qingicon:error",
	});
}

export default Component;
