import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zohp454ep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zohp454ep"/>`,
		"fallback": "qingicon:security-group",
	});
}

export default Component;
