import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oa2rg0boz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oa2rg0boz"/>`,
		"fallback": "qingicon:aperture-2",
	});
}

export default Component;
