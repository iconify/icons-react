import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/m/mbo573e-e.css';
import '../../css/m/mtl6hrb6w.css';
import '../../css/s/skajzhb0a.css';
import '../../css/p/pgf0ggekd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ezndfvp5n"/><path class="mbo573e-e"/><path class="mtl6hrb6w"/><path class="skajzhb0a"/><path class="pgf0ggekd"/></g>`,
		"fallback": "fmicon:gallery-edit-outline",
	});
}

export default Component;
