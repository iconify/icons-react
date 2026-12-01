import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v1f2d4y_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v1f2d4y_j"/>`,
		"fallback": "tabler:secret-phrases-filled",
	});
}

export default Component;
