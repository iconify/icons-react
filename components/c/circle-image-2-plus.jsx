import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xj584jg1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xj584jg1r"/>`,
		"fallback": "qingicon:circle-image-2-plus",
	});
}

export default Component;
