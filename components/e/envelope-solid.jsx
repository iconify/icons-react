import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvgwaacay.css';
import '../../css/s/szk_8nmlc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvgwaacay"/><path class="szk_8nmlc"/>`,
		"fallback": "pikaicons:envelope-solid",
	});
}

export default Component;
