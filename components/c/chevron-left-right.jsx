import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gmc43abqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gmc43abqj"/>`,
		"fallback": "qingicon:chevron-left-right",
	});
}

export default Component;
