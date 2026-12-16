import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pkzq9s5pz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pkzq9s5pz"/>`,
		"fallback": "withicons:loader-pinwheel-solid",
	});
}

export default Component;
