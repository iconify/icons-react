import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cn2eeqblt.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cn2eeqblt"/>`,
		"fallback": "pullo:hourglass-slash-bold",
	});
}

export default Component;
