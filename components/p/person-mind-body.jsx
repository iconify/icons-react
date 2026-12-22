import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z_qh59-dz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z_qh59-dz"/>`,
		"fallback": "tabler:person-mind-body",
	});
}

export default Component;
