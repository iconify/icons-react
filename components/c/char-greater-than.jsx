import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ktjyw130g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ktjyw130g"/>`,
		"fallback": "qingicon:char-greater-than",
	});
}

export default Component;
