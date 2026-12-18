import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rftd37bmo.css';
import '../../css/c/cw3rrginz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="rftd37bmo"/><path class="cw3rrginz"/>`,
		"fallback": "pikaicons:clipboard-check-duo-solid",
	});
}

export default Component;
