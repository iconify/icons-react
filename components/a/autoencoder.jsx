import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sqii1b4bi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sqii1b4bi"/>`,
		"fallback": "qingicon:autoencoder",
	});
}

export default Component;
