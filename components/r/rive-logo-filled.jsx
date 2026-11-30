import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ynvl2vb5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ynvl2vb5s"/>`,
		"fallback": "kineticons:rive-logo-filled",
	});
}

export default Component;
