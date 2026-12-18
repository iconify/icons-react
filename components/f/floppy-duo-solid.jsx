import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5n295b8s.css';
import '../../css/r/rxr7k3blo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="l5n295b8s"/><path class="rxr7k3blo"/>`,
		"fallback": "pikaicons:floppy-duo-solid",
	});
}

export default Component;
