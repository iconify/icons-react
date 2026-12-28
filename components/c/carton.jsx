import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fex0q3mwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fex0q3mwl"/>`,
		"fallback": "vadivam:carton",
	});
}

export default Component;
