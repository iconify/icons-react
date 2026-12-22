import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wyb88thfh.css';
import '../../css/a/a6rbs2b5e.css';
import '../../css/w/wtcsu2bhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wyb88thfh"/><path class="a6rbs2b5e"/><path class="wtcsu2bhr"/></g>`,
		"fallback": "matita:ice-cream-cone",
	});
}

export default Component;
