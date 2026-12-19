import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zrkwe3-kr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zrkwe3-kr"/>`,
		"fallback": "qingicon:house",
	});
}

export default Component;
