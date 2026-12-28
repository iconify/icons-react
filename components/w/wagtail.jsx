import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fr6bkjbnp.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fr6bkjbnp"/>`,
		"fallback": "devicon-plain:wagtail",
	});
}

export default Component;
