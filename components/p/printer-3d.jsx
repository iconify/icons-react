import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gyi3ssbgr.css';
import '../../css/r/r8gftkfhp.css';
import '../../css/g/gb-cv-d2p.css';
import '../../css/x/xvlthy2sr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="gyi3ssbgr"/><path transform="translate(-.664 -.664)scale(1.083)" class="r8gftkfhp"/><path transform="translate(-.664 -.664)scale(1.083)" class="gb-cv-d2p"/><path transform="translate(-.664 -.664)scale(1.083)" class="xvlthy2sr"/></g>`,
		"fallback": "kubai-duotone:printer-3d",
	});
}

export default Component;
