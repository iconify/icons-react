import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cqz9x5b3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cqz9x5b3b"/>`,
		"fallback": "kineticons:cockroach-labs-logo",
	});
}

export default Component;
