import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/scuupbc4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="scuupbc4y"/>`,
		"fallback": "qingicon:cloud-dollar",
	});
}

export default Component;
