import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/suq06abck.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="suq06abck"/>`,
		"fallback": "pinhead:paper-with-justified-text-beside-pencil",
	});
}

export default Component;
