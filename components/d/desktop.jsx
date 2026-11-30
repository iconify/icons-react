import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hv1vzjbwi.css';
import '../../css/t/tm2gxxbwh.css';
import '../../css/p/p19gpybdw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hv1vzjbwi"/><path class="tm2gxxbwh"/><path class="p19gpybdw"/></g>`,
		"fallback": "kubai-duotone:desktop",
	});
}

export default Component;
