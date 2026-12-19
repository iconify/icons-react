import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrxu8bcvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nrxu8bcvn"/>`,
		"fallback": "qingicon:loader-4",
	});
}

export default Component;
