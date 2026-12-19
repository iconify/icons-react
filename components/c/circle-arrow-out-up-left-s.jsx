import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z91knl7um.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z91knl7um"/>`,
		"fallback": "qingicon:circle-arrow-out-up-left-s",
	});
}

export default Component;
