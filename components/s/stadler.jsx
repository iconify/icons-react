import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tx2x8fbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tx2x8fbof"/>`,
		"fallback": "thesvg-color:stadler",
	});
}

export default Component;
