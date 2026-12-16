import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zrg71vb4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zrg71vb4i"/>`,
		"fallback": "hugeicons:panel-left",
	});
}

export default Component;
