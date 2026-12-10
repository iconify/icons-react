import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fr6xbbblv.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fr6xbbblv"/>`,
		"fallback": "pullo:clock-check-light",
	});
}

export default Component;
