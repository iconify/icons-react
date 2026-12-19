import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mhybyhxnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mhybyhxnn"/>`,
		"fallback": "qingicon:file-ppt-2",
	});
}

export default Component;
