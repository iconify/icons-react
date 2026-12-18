import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/egqyq0b3m.css';
import '../../css/l/ly4gzdb8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="egqyq0b3m"/><path class="ly4gzdb8n"/>`,
		"fallback": "pikaicons:floppy-duo-stroke",
	});
}

export default Component;
