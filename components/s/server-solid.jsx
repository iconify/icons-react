import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i0si3zi6z.css';
import '../../css/c/ci35j_dvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="i0si3zi6z"/><path clip-rule="evenodd" class="ci35j_dvm"/>`,
		"fallback": "pikaicons:server-solid",
	});
}

export default Component;
