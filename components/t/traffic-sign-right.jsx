import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gdfgzr81b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gdfgzr81b"/>`,
		"fallback": "qingicon:traffic-sign-right",
	});
}

export default Component;
