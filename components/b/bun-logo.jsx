import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uys38-bdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uys38-bdp"/>`,
		"fallback": "kineticons:bun-logo",
	});
}

export default Component;
