import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eh-36tb7v.css';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eh-36tb7v"/>`,
		"fallback": "thesvg-color:agent-skills",
	});
}

export default Component;
