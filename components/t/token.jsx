import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hyjvq1bzn.css';
import '../../css/j/jmvm0wb0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hyjvq1bzn"/><path class="jmvm0wb0s"/>`,
		"fallback": "pikaicons:token",
	});
}

export default Component;
