import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lidtm5bjt.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lidtm5bjt"/>`,
		"fallback": "pinhead:peace-sign",
	});
}

export default Component;
