import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rafjvdxaw.css';
import '../../css/b/b9nktyb0u.css';
import '../../css/c/c_yq9tbul.css';
import '../../css/x/xis68psnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rafjvdxaw"/><path class="b9nktyb0u"/><path class="c_yq9tbul"/><path class="xis68psnw"/></g>`,
		"fallback": "kineticons:forest",
	});
}

export default Component;
