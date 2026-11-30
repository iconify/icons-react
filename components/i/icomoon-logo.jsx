import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/edxzlcb7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="edxzlcb7j"/>`,
		"fallback": "kineticons:icomoon-logo",
	});
}

export default Component;
