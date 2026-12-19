import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pz9u3cboa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pz9u3cboa"/>`,
		"fallback": "fmicon:arrow-right-2-twotone",
	});
}

export default Component;
