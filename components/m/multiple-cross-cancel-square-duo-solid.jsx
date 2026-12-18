import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lr7zz2fgi.css';
import '../../css/y/ymmm4jbqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lr7zz2fgi"/><path class="ymmm4jbqs"/>`,
		"fallback": "pikaicons:multiple-cross-cancel-square-duo-solid",
	});
}

export default Component;
