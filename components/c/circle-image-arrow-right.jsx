import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/or9fidcjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="or9fidcjr"/>`,
		"fallback": "qingicon:circle-image-arrow-right",
	});
}

export default Component;
