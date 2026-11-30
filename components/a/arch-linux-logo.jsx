import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdf6p046i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdf6p046i"/>`,
		"fallback": "kineticons:arch-linux-logo",
	});
}

export default Component;
