import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/blufyab_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="blufyab_o"/>`,
		"fallback": "meteor-icons:book-open",
	});
}

export default Component;
