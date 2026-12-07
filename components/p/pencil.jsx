import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mh6cjhbsl.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mh6cjhbsl"/>`,
		"fallback": "pinhead:pencil",
	});
}

export default Component;
