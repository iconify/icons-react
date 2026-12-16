import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/th8gklbso.css';
import '../../css/s/sx9ud3z6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary th8gklbso"/><path class="primary sx9ud3z6b"/>`,
		"fallback": "iconaut:kali-linux-duo",
	});
}

export default Component;
