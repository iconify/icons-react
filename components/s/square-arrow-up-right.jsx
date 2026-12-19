import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zubjc75xl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zubjc75xl"/>`,
		"fallback": "qingicon:square-arrow-up-right",
	});
}

export default Component;
