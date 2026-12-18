import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u6dzn1b0r.css';
import '../../css/r/rqtwa1bzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u6dzn1b0r"/><path class="rqtwa1bzy"/>`,
		"fallback": "pikaicons:pencil-edit-duo-stroke",
	});
}

export default Component;
