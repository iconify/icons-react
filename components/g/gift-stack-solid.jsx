import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kh4wunkal.css';
import '../../css/k/kf2ros7fj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kh4wunkal wm-k"/><path class="kf2ros7fj wm-a"/></g>`,
		"fallback": "withicons:gift-stack-solid",
	});
}

export default Component;
