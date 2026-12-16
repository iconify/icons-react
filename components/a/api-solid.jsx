import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aor7-sb6k.css';
import '../../css/g/gqlfksbaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aor7-sb6k wm-k"/><path class="gqlfksbaf wm-a"/></g>`,
		"fallback": "withicons:api-solid",
	});
}

export default Component;
