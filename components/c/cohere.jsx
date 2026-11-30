import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rrqj55bdq.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rrqj55bdq"/>`,
		"fallback": "devicon-plain:cohere",
	});
}

export default Component;
