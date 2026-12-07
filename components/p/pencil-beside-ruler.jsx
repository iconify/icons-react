import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rc89x6b4n.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rc89x6b4n"/>`,
		"fallback": "pinhead:pencil-beside-ruler",
	});
}

export default Component;
