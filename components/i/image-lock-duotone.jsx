import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l30hd36ln.css';
import '../../css/i/iiu9463-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l30hd36ln secondary"/><path class="iiu9463-i primary"/></g>`,
		"fallback": "iconaut:image-lock-duotone",
	});
}

export default Component;
