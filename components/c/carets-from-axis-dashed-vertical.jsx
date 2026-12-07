import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wne8336rl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wne8336rl"/>`,
		"fallback": "vadivam:carets-from-axis-dashed-vertical",
	});
}

export default Component;
