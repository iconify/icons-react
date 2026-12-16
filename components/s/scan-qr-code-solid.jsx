import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bi673cb-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bi673cb-h"/>`,
		"fallback": "withicons:scan-qr-code-solid",
	});
}

export default Component;
