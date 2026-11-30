import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b_xr6bbhg.css';
import '../../css/y/yydnv8u2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b_xr6bbhg"/><path class="yydnv8u2g"/>`,
		"fallback": "lucide-extended:columns-2-plus-right-filled",
	});
}

export default Component;
