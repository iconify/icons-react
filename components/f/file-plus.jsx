import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zkw7o58ht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zkw7o58ht"/>`,
		"fallback": "qingicon:file-plus",
	});
}

export default Component;
