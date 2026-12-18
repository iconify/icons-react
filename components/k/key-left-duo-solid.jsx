import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eimgb1brm.css';
import '../../css/z/zvow3jbvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eimgb1brm"/><path class="zvow3jbvq"/>`,
		"fallback": "pikaicons:key-left-duo-solid",
	});
}

export default Component;
