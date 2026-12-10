import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gxm_q6b2j.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gxm_q6b2j"/>`,
		"fallback": "pullo:folder-x-fill",
	});
}

export default Component;
