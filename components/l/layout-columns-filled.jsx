import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/imzpyzb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="imzpyzb8i"/>`,
		"fallback": "tabler:layout-columns-filled",
	});
}

export default Component;
