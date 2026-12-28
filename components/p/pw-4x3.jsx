import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xgq-w777z.css';
import '../../css/u/uwo8okdxr.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xgq-w777z"/><circle class="uwo8okdxr"/>`,
		"fallback": "flag:pw-4x3",
	});
}

export default Component;
