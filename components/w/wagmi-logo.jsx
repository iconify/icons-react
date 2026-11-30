import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fqpm0etgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fqpm0etgy"/>`,
		"fallback": "kineticons:wagmi-logo",
	});
}

export default Component;
