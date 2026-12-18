import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/enwossf3r.css';
import '../../css/y/ymmm4jbqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="enwossf3r"/><path class="ymmm4jbqs"/>`,
		"fallback": "pikaicons:multiple-cross-cancel-circle-duo-solid",
	});
}

export default Component;
