import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/x/x4y9qpbyu.css';
import '../../css/b/bil43lv7z.css';
import '../../css/y/yjc5ddcwe.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="x4y9qpbyu"/><path class="bil43lv7z"/><path class="yjc5ddcwe"/></g>`,
		"fallback": "kubai-duotone:circle-ellipsis",
	});
}

export default Component;
