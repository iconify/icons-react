import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ajg-bobgb.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ajg-bobgb"/>`,
		"fallback": "pinhead:tired-face-with-sweat-in-circle-outline",
	});
}

export default Component;
