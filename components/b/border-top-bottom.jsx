import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ftjx-rf5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ftjx-rf5r"/>`,
		"fallback": "qingicon:border-top-bottom",
	});
}

export default Component;
