import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ph1s8mlqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ph1s8mlqw"/>`,
		"fallback": "tabler:ux-circle-filled",
	});
}

export default Component;
