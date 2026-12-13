import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z_zr--bgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z_zr--bgy"/>`,
		"fallback": "meteor-icons:notion",
	});
}

export default Component;
