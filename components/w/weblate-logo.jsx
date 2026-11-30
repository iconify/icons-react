import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/voc4fibft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="voc4fibft"/>`,
		"fallback": "kineticons:weblate-logo",
	});
}

export default Component;
