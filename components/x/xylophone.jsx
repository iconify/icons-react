import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hye2-pcpg.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hye2-pcpg"/>`,
		"fallback": "pullo:xylophone",
	});
}

export default Component;
