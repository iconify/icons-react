import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xxmu-uqoc.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xxmu-uqoc"/>`,
		"fallback": "pinhead:a-frame-signboard-with-flush-left-text",
	});
}

export default Component;
