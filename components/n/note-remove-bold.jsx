import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fdzt86qqp.css';
import '../../css/n/nmh7n9b1f.css';
import '../../css/e/er3jnsbeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fdzt86qqp"/><path class="nmh7n9b1f"/><path class="nmh7n9b1f"/><path class="er3jnsbeo"/></g>`,
		"fallback": "fmicon:note-remove-bold",
	});
}

export default Component;
