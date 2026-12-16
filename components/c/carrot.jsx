import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kwk4n82cf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kwk4n82cf"/>`,
		"fallback": "meteor-icons:carrot",
	});
}

export default Component;
