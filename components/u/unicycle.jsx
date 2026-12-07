import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ujojisb7v.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ujojisb7v"/>`,
		"fallback": "pinhead:unicycle",
	});
}

export default Component;
