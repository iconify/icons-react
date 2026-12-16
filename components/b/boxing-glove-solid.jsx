import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lsboibj7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lsboibj7o"/>`,
		"fallback": "withicons:boxing-glove-solid",
	});
}

export default Component;
