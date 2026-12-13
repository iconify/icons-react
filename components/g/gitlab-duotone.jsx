import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kgoeqtjlz.css';
import '../../css/j/j_-xx3bzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kgoeqtjlz secondary"/><path class="j_-xx3bzw primary"/></g>`,
		"fallback": "iconaut:gitlab-duotone",
	});
}

export default Component;
