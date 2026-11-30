import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v7xbub36e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v7xbub36e"/>`,
		"fallback": "kineticons:hashnode-logo-filled",
	});
}

export default Component;
