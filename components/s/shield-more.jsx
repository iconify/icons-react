import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g6uys1ria.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g6uys1ria"/>`,
		"fallback": "qingicon:shield-more",
	});
}

export default Component;
