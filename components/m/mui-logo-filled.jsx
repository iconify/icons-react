import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fkkzbabtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fkkzbabtv"/>`,
		"fallback": "kineticons:mui-logo-filled",
	});
}

export default Component;
