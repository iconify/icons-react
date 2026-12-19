import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z29fcxe0i.css';
import '../../css/b/bog2nvc1a.css';
import '../../css/c/cy8tgzbia.css';
import '../../css/p/pvabxg34q.css';
import '../../css/r/rwqa730lw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z29fcxe0i"/><path class="bog2nvc1a"/><path class="cy8tgzbia"/><path class="pvabxg34q"/><path class="rwqa730lw"/></g>`,
		"fallback": "fmicon:dropbox-outline",
	});
}

export default Component;
