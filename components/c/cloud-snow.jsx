import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mh8r46bcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mh8r46bcw"/>`,
		"fallback": "meteor-icons:cloud-snow",
	});
}

export default Component;
