import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ncdikuf1v.css';
import '../../css/q/qfh5hyi2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ncdikuf1v"/><path class="qfh5hyi2v"/>`,
		"fallback": "pikaicons:printer-duo-solid",
	});
}

export default Component;
