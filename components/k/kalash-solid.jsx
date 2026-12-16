import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ooz_6yb4a.css';
import '../../css/m/my7qiubiv.css';
import '../../css/b/bs0gdgb5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ooz_6yb4a wm-a"/><path class="my7qiubiv wm-k"/><path class="bs0gdgb5r wm-k"/></g>`,
		"fallback": "withicons:kalash-solid",
	});
}

export default Component;
