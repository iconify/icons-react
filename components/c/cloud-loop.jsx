import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gqyuoo4ks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gqyuoo4ks"/>`,
		"fallback": "qingicon:cloud-loop",
	});
}

export default Component;
