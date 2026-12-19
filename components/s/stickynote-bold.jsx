import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aj72ruwua.css';
import '../../css/v/v8_eyvo5v.css';
import '../../css/n/nmh7n9b1f.css';
import '../../css/b/b36bm7zgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aj72ruwua"/><path class="v8_eyvo5v"/><path class="nmh7n9b1f"/><path class="nmh7n9b1f"/><path class="b36bm7zgp"/></g>`,
		"fallback": "fmicon:stickynote-bold",
	});
}

export default Component;
