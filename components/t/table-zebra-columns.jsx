import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s912b7q8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s912b7q8z"/>`,
		"fallback": "qingicon:table-zebra-columns",
	});
}

export default Component;
