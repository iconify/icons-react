import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bik9i-brk.css';
import '../../css/o/on2pgl2cn.css';
import '../../css/l/ln-jcljti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="bik9i-brk"/><path class="on2pgl2cn"/><path class="ln-jcljti"/></g>`,
		"fallback": "matita:bookmark-plus",
	});
}

export default Component;
