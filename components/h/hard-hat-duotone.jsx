import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/w/wu1kwxb6y.css';
import '../../css/h/h-f8vdb8k.css';
import '../../css/e/eb8q9wbgb.css';
import '../../css/v/vmyh4gfku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="wu1kwxb6y"/><path class="h-f8vdb8k"/><path class="eb8q9wbgb"/><path class="vmyh4gfku"/></g>`,
		"fallback": "kineticons:hard-hat-duotone",
	});
}

export default Component;
