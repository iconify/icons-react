import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y4fxutb6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y4fxutb6y"/>`,
		"fallback": "kineticons:wakatime-logo-filled",
	});
}

export default Component;
