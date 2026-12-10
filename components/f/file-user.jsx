import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u76kxwkna.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u76kxwkna"/>`,
		"fallback": "pullo:file-user",
	});
}

export default Component;
