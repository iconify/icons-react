import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r70pcccyp.css';

const viewBox = {"width":1252,"height":757.78};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r70pcccyp"/>`,
		"fallback": "thesvg-color:docker-new-light",
	});
}

export default Component;
