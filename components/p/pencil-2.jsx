import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/svm6u3bsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="svm6u3bsw"/>`,
		"fallback": "qingicon:pencil-2",
	});
}

export default Component;
