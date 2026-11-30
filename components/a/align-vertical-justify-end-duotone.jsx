import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yoy136bel.css';
import '../../css/z/zpmbsqb2n.css';
import '../../css/e/eisa2cb9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yoy136bel"/><path class="zpmbsqb2n"/><path class="yoy136bel"/><path class="zpmbsqb2n"/><path class="eisa2cb9u"/></g>`,
		"fallback": "kineticons:align-vertical-justify-end-duotone",
	});
}

export default Component;
