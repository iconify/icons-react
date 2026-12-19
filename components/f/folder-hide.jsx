import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hzu7g4ioc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hzu7g4ioc"/>`,
		"fallback": "qingicon:folder-hide",
	});
}

export default Component;
