import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-rxz29-m.css';
import '../../css/u/ujkojwbyb.css';
import '../../css/a/azdvjnnhi.css';
import '../../css/n/niye83xof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k-rxz29-m"/><path class="ujkojwbyb"/><path class="azdvjnnhi"/><path class="niye83xof"/></g>`,
		"fallback": "kineticons:iteration-duotone",
	});
}

export default Component;
