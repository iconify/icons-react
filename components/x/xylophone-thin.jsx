import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/il_4jpblc.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="il_4jpblc"/>`,
		"fallback": "pullo:xylophone-thin",
	});
}

export default Component;
