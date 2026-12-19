import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gtto_t2na.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gtto_t2na"/>`,
		"fallback": "qingicon:box-shadow",
	});
}

export default Component;
