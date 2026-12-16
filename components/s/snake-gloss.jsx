import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b2hqcriqh.css';
import '../../css/d/ds8y8wc8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b2hqcriqh wm-k"/><path class="ds8y8wc8f wm-k"/></g>`,
		"fallback": "withicons:snake-gloss",
	});
}

export default Component;
