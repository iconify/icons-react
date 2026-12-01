import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/td8vggb5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="td8vggb5u"/>`,
		"fallback": "tabler:chocolate-filled",
	});
}

export default Component;
