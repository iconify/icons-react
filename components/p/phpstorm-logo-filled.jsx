import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a_01uvbgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a_01uvbgy"/>`,
		"fallback": "kineticons:phpstorm-logo-filled",
	});
}

export default Component;
