import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oiyh6hbpf.css';
import '../../css/m/m3nn8oq8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oiyh6hbpf"/><path class="m3nn8oq8s"/>`,
		"fallback": "pikaicons:medical-cross-duo-stroke",
	});
}

export default Component;
