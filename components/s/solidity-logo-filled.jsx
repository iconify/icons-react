import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lgqji7f9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lgqji7f9x"/>`,
		"fallback": "kineticons:solidity-logo-filled",
	});
}

export default Component;
