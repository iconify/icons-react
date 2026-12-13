import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uf4c5hbbi.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uf4c5hbbi"/>`,
		"fallback": "devicon-plain:statamic-wordmark",
	});
}

export default Component;
