import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pfwmdbccv.css';
import '../../css/u/u5xwn3olp.css';
import '../../css/c/cbih0kbax.css';
import '../../css/g/ggd1kwbxn.css';
import '../../css/m/mzhh6vu0n.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pfwmdbccv"/><path class="u5xwn3olp"/><path class="cbih0kbax"/><path class="ggd1kwbxn"/><path class="mzhh6vu0n"/></g>`,
		"fallback": "kubai-duotone:air-conditioner",
	});
}

export default Component;
