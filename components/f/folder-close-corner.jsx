import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o-6llsb-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o-6llsb-o"/>`,
		"fallback": "qingicon:folder-close-corner",
	});
}

export default Component;
