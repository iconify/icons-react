import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/evza1x6xn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="evza1x6xn"/>`,
		"fallback": "tabler:unlink",
	});
}

export default Component;
