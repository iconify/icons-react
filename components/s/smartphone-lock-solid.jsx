import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z4m0o3uzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z4m0o3uzt"/>`,
		"fallback": "withicons:smartphone-lock-solid",
	});
}

export default Component;
