import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dem--3bdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dem--3bdf"/>`,
		"fallback": "kubai-line:arrow-up-right",
	});
}

export default Component;
