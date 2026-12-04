import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t86wd15kk.css';

const viewBox = {"width":807,"height":818};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t86wd15kk"/>`,
		"fallback": "thesvg-color:curio-light",
	});
}

export default Component;
