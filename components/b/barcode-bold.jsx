import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z1t3rgd9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z1t3rgd9t"/>`,
		"fallback": "fmicon:barcode-bold",
	});
}

export default Component;
