import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dqwgx9bio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dqwgx9bio"/>`,
		"fallback": "withicons:bed-double-gloss",
	});
}

export default Component;
