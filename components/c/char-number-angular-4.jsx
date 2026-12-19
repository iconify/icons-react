import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrygfcbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nrygfcbpb"/>`,
		"fallback": "qingicon:char-number-angular-4",
	});
}

export default Component;
