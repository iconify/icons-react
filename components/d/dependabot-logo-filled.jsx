import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzb9nwj4c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzb9nwj4c"/>`,
		"fallback": "kineticons:dependabot-logo-filled",
	});
}

export default Component;
