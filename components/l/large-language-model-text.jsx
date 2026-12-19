import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mr27miqnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mr27miqnv"/>`,
		"fallback": "qingicon:large-language-model-text",
	});
}

export default Component;
