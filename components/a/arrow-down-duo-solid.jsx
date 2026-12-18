import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lzy6ztb_v.css';
import '../../css/x/xy2-lfb7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lzy6ztb_v"/><path class="xy2-lfb7c"/>`,
		"fallback": "pikaicons:arrow-down-duo-solid",
	});
}

export default Component;
