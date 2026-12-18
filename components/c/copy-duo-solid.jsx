import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l8_jdtj6l.css';
import '../../css/g/g5i6n4fop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l8_jdtj6l"/><path class="g5i6n4fop"/>`,
		"fallback": "pikaicons:copy-duo-solid",
	});
}

export default Component;
