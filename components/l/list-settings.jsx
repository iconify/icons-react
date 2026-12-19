import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t8timybxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t8timybxg"/>`,
		"fallback": "qingicon:list-settings",
	});
}

export default Component;
