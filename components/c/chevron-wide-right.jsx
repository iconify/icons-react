import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gf5owubaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gf5owubaf"/>`,
		"fallback": "qingicon:chevron-wide-right",
	});
}

export default Component;
