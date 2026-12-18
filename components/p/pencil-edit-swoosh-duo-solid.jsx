import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p7w6p05oa.css';
import '../../css/g/gk6gwcc2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p7w6p05oa"/><path class="gk6gwcc2y"/>`,
		"fallback": "pikaicons:pencil-edit-swoosh-duo-solid",
	});
}

export default Component;
