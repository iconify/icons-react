import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zeal38-ih.css';

const viewBox = {"width":298,"height":92.321};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zeal38-ih"/>`,
		"fallback": "thesvg-color:time",
	});
}

export default Component;
