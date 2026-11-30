import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z6d9lcbqg.css';
import '../../css/x/xvi8--95l.css';
import '../../css/l/latnglric.css';
import '../../css/f/flgetyb-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z6d9lcbqg"/><path class="xvi8--95l"/><path class="latnglric"/><path class="flgetyb-a"/></g>`,
		"fallback": "kineticons:letter-x-duotone",
	});
}

export default Component;
