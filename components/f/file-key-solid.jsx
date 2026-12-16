import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lpqgv39-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lpqgv39-x"/>`,
		"fallback": "withicons:file-key-solid",
	});
}

export default Component;
