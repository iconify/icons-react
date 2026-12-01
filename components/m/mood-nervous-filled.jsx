import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s2c9f4a3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s2c9f4a3y"/>`,
		"fallback": "tabler:mood-nervous-filled",
	});
}

export default Component;
