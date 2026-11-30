import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vm1097bkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vm1097bkz"/>`,
		"fallback": "kineticons:cachyos-logo",
	});
}

export default Component;
