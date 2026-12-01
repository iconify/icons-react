import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tf4zx1bcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tf4zx1bcl"/>`,
		"fallback": "tabler:lens-concave-filled",
	});
}

export default Component;
