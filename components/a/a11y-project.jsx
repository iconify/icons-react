import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hbxbhvu4u.css';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hbxbhvu4u"/>`,
		"fallback": "thesvg-color:a11y-project",
	});
}

export default Component;
