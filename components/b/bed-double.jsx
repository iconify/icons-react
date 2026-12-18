import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jv3b6na5h.css';
import '../../css/i/i7m88v14d.css';
import '../../css/u/unqnoebcz.css';
import '../../css/i/i9o7qdb-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jv3b6na5h"/><path class="i7m88v14d"/><path class="unqnoebcz"/><path class="i9o7qdb-d"/></g>`,
		"fallback": "kubai-line:bed-double",
	});
}

export default Component;
