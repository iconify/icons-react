import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jkpkpy6dx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jkpkpy6dx"/>`,
		"fallback": "kineticons:radix-ui-logo-filled",
	});
}

export default Component;
