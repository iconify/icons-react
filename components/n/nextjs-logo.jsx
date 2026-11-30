import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ldumf-bcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ldumf-bcd"/>`,
		"fallback": "kineticons:nextjs-logo",
	});
}

export default Component;
