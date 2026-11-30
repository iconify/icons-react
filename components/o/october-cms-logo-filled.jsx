import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/glr94rbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="glr94rbjk"/>`,
		"fallback": "kineticons:october-cms-logo-filled",
	});
}

export default Component;
