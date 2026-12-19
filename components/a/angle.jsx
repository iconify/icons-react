import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zsqmf9ztm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zsqmf9ztm"/>`,
		"fallback": "qingicon:angle",
	});
}

export default Component;
