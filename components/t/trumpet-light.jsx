import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b7e_g1bde.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b7e_g1bde"/>`,
		"fallback": "pullo:trumpet-light",
	});
}

export default Component;
