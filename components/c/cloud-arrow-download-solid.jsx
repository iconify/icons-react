import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z7pzii6jk.css';
import '../../css/j/jksntabpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z7pzii6jk"/><path class="jksntabpd"/>`,
		"fallback": "pikaicons:cloud-arrow-download-solid",
	});
}

export default Component;
