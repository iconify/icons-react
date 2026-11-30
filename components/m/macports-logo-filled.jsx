import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gtz07l72y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gtz07l72y"/>`,
		"fallback": "kineticons:macports-logo-filled",
	});
}

export default Component;
