import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v758ezbaf.css';

const viewBox = {"width":120,"height":90};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v758ezbaf"/>`,
		"fallback": "thesvg-color:amux-ai-light",
	});
}

export default Component;
