import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sggzfb1qo.css';

const viewBox = {"width":209,"height":209};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sggzfb1qo"/>`,
		"fallback": "thesvg-color:blockstream-dark",
	});
}

export default Component;
