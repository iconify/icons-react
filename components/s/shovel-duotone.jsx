import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/cgon3r0xg.css';
import '../../css/y/yu5bbv23y.css';
import '../../css/a/aj4gd9b1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="cgon3r0xg"/><path class="yu5bbv23y"/><path class="aj4gd9b1e"/></g>`,
		"fallback": "kineticons:shovel-duotone",
	});
}

export default Component;
