import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jxg6z63sx.css';
import '../../css/u/u5f4ubbnj.css';
import '../../css/o/ozlvp0pyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jxg6z63sx"/><path class="u5f4ubbnj"/><path class="ozlvp0pyr"/></g>`,
		"fallback": "tabler:library-photo-filled",
	});
}

export default Component;
