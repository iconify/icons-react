import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t0g77wyeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t0g77wyeb"/>`,
		"fallback": "qingicon:circle-image-arrow-left",
	});
}

export default Component;
