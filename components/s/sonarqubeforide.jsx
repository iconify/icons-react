import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mbpiq9b_b.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mbpiq9b_b"/>`,
		"fallback": "devicon:sonarqubeforide",
	});
}

export default Component;
