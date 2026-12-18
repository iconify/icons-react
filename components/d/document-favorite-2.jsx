import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/z/zm128cb7e.css';
import '../../css/v/v8lf3zj9o.css';
import '../../css/g/gezw-qv1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="zm128cb7e"/><path class="v8lf3zj9o"/><path class="gezw-qv1v"/></g>`,
		"fallback": "biskit:document-favorite-2",
	});
}

export default Component;
