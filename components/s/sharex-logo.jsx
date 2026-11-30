import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ldqlf2-mb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ldqlf2-mb"/>`,
		"fallback": "kineticons:sharex-logo",
	});
}

export default Component;
