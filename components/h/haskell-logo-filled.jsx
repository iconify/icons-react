import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vn_6i3k5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vn_6i3k5b"/>`,
		"fallback": "kineticons:haskell-logo-filled",
	});
}

export default Component;
