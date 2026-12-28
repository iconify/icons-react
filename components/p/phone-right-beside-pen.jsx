import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ya2qbu7os.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ya2qbu7os"/>`,
		"fallback": "pinhead:phone-right-beside-pen",
	});
}

export default Component;
