import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/igjvn5bqa.css';
import '../../css/x/xub7-9lrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="igjvn5bqa"/><path class="xub7-9lrh"/>`,
		"fallback": "pikaicons:x-com-contrast",
	});
}

export default Component;
