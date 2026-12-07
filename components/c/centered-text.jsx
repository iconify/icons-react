import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g0t3_cchy.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g0t3_cchy"/>`,
		"fallback": "pinhead:centered-text",
	});
}

export default Component;
