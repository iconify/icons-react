import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tx3m6g3dn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tx3m6g3dn"/>`,
		"fallback": "qingicon:generative-model",
	});
}

export default Component;
