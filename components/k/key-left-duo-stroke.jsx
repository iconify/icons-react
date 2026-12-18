import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bu075fbfs.css';
import '../../css/d/d_n2cs_bf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bu075fbfs"/><path class="d_n2cs_bf"/>`,
		"fallback": "pikaicons:key-left-duo-stroke",
	});
}

export default Component;
