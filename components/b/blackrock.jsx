import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g4w1-cc-y.css';

const viewBox = {"width":152,"height":22};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g4w1-cc-y"/>`,
		"fallback": "thesvg-color:blackrock",
	});
}

export default Component;
