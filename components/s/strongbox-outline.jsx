import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/i/i5qwdjako.css';
import '../../css/r/r41_h4b0i.css';
import '../../css/b/bubn73bsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="i5qwdjako"/><path class="r41_h4b0i"/><path class="bubn73bsd"/></g>`,
		"fallback": "fmicon:strongbox-outline",
	});
}

export default Component;
