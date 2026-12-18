import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jf3rkgbrp.css';
import '../../css/y/yfs68or3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jf3rkgbrp"/><path class="yfs68or3w"/>`,
		"fallback": "pikaicons:framer-duo-solid",
	});
}

export default Component;
