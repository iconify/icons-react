import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sob_fpbpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sob_fpbpv"/>`,
		"fallback": "qingicon:2d-xy",
	});
}

export default Component;
