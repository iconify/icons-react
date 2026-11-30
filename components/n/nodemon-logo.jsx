import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iavmk2r7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iavmk2r7g"/>`,
		"fallback": "kineticons:nodemon-logo",
	});
}

export default Component;
