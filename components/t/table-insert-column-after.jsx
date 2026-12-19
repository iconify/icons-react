import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vza1-ac4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vza1-ac4h"/>`,
		"fallback": "qingicon:table-insert-column-after",
	});
}

export default Component;
