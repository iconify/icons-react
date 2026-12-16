import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z5jyfqbup.css';
import '../../css/c/crfz3-isu.css';
import '../../css/p/pqa7-vkgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wm-k z5jyfqbup"/><path class="crfz3-isu wm-a"/><path class="pqa7-vkgw wm-deco"/></g>`,
		"fallback": "withicons-kawaii:language",
	});
}

export default Component;
