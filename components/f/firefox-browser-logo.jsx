import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afan6ob-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afan6ob-g"/>`,
		"fallback": "kineticons:firefox-browser-logo",
	});
}

export default Component;
