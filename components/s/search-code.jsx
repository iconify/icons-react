import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hjm6-pbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hjm6-pbpi"/>`,
		"fallback": "qingicon:search-code",
	});
}

export default Component;
