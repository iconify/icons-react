import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f__n_fh8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f__n_fh8c"/>`,
		"fallback": "meteor-icons:language",
	});
}

export default Component;
