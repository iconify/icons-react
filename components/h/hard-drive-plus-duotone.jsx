import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gugjafbap.css';
import '../../css/z/zzqs-u_xd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gugjafbap secondary"/><path class="primary zzqs-u_xd"/></g>`,
		"fallback": "iconaut:hard-drive-plus-duotone",
	});
}

export default Component;
