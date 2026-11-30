import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m88-2ybsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m88-2ybsn"/>`,
		"fallback": "kineticons:chevron-left",
	});
}

export default Component;
