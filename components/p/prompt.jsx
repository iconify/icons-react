import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1sjny57a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n1sjny57a"/>`,
		"fallback": "qingicon:prompt",
	});
}

export default Component;
