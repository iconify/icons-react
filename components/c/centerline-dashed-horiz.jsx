import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qvzrbbc1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qvzrbbc1j"/>`,
		"fallback": "qingicon:centerline-dashed-horiz",
	});
}

export default Component;
