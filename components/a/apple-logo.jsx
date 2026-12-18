import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eeyhaqbzt.css';
import '../../css/r/rraxoyb0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eeyhaqbzt"/><path class="rraxoyb0x"/>`,
		"fallback": "pikaicons:apple-logo",
	});
}

export default Component;
