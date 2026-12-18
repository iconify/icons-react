import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dh6t4qb2w.css';
import '../../css/t/t5msbbc_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="dh6t4qb2w"/><path class="t5msbbc_t"/>`,
		"fallback": "pikaicons:cloud-sun-duo-solid",
	});
}

export default Component;
