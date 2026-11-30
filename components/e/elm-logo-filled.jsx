import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qpm6s_j-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qpm6s_j-f"/>`,
		"fallback": "kineticons:elm-logo-filled",
	});
}

export default Component;
