import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ymqby9u-z.css';
import '../../css/i/i6f--khoc.css';
import '../../css/r/r9r2exbuw.css';
import '../../css/b/bos0j4biy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ymqby9u-z"/><path class="i6f--khoc"/><path class="r9r2exbuw"/><path class="bos0j4biy"/></g>`,
		"fallback": "kineticons:signature-duotone",
	});
}

export default Component;
