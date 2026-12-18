import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/di1qgf_8z.css';
import '../../css/x/xnbaxhbbk.css';
import '../../css/x/xgndcwb3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="di1qgf_8z"/><path class="xnbaxhbbk"/><path class="xgndcwb3k"/>`,
		"fallback": "pikaicons:user-circle-duo-solid",
	});
}

export default Component;
