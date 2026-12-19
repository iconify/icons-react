import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lz1fcy_vb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lz1fcy_vb"/>`,
		"fallback": "qingicon:globe-stand",
	});
}

export default Component;
