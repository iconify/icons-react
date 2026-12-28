import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x2ob6bc_q.css';
import '../../css/p/puz9n3kgj.css';
import '../../css/c/cpfbo7rrl.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x2ob6bc_q"/><path class="puz9n3kgj"/><path class="cpfbo7rrl"/>`,
		"fallback": "flag:cr-1x1",
	});
}

export default Component;
