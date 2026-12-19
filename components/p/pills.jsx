import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r1q9f8bra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r1q9f8bra"/>`,
		"fallback": "qingicon:pills",
	});
}

export default Component;
