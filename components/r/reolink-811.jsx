import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ldd0578jk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ldd0578jk"/>`,
		"fallback": "cbi:reolink-811",
	});
}

export default Component;
