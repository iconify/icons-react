import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y0n4c8bvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y0n4c8bvu"/>`,
		"fallback": "kineticons:open-containers-initiative-logo-filled",
	});
}

export default Component;
