import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hlm3n2bgn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hlm3n2bgn"/>`,
		"fallback": "withicons:arrow-big-right-gloss",
	});
}

export default Component;
