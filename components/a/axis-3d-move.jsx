import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vhyn7eb8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vhyn7eb8t"/>`,
		"fallback": "qingicon:axis-3d-move",
	});
}

export default Component;
