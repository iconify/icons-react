import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sx8utwkan.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sx8utwkan"/>`,
		"fallback": "qingicon:padding-bottom",
	});
}

export default Component;
