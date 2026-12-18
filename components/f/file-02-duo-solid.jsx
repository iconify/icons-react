import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s063-uwug.css';
import '../../css/a/ald_0__xv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s063-uwug"/><path class="ald_0__xv"/>`,
		"fallback": "pikaicons:file-02-duo-solid",
	});
}

export default Component;
