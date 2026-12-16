import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sj3spzebu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sj3spzebu"/>`,
		"fallback": "meteor-icons:align-right",
	});
}

export default Component;
