import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vsad-8bry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vsad-8bry"/>`,
		"fallback": "qingicon:moon-crescent-horizon",
	});
}

export default Component;
