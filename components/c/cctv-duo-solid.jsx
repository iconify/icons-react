import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lsa2gvb3o.css';
import '../../css/z/zaapd9bsj.css';
import '../../css/u/utph9bc6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lsa2gvb3o"/><path class="zaapd9bsj"/><path class="utph9bc6y"/>`,
		"fallback": "pikaicons:cctv-duo-solid",
	});
}

export default Component;
