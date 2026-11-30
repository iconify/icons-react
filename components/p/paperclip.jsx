import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pdl_3987i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pdl_3987i"/>`,
		"fallback": "kineticons:paperclip",
	});
}

export default Component;
