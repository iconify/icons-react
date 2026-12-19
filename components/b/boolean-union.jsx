import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sllsj1fcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sllsj1fcb"/>`,
		"fallback": "qingicon:boolean-union",
	});
}

export default Component;
