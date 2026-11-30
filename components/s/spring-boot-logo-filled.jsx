import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hd82umuys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hd82umuys"/>`,
		"fallback": "kineticons:spring-boot-logo-filled",
	});
}

export default Component;
