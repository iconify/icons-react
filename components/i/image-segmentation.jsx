import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a80201b1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a80201b1m"/>`,
		"fallback": "qingicon:image-segmentation",
	});
}

export default Component;
