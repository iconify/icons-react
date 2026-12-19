import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ivc-a5bbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ivc-a5bbn"/>`,
		"fallback": "qingicon:refresh-pound",
	});
}

export default Component;
