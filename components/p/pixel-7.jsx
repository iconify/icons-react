import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lzl-msbov.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lzl-msbov"/>`,
		"fallback": "pinhead:pixel-7",
	});
}

export default Component;
