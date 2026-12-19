import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/anqu0dbne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="anqu0dbne"/>`,
		"fallback": "qingicon:send-up-left",
	});
}

export default Component;
