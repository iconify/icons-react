import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/js-6tyb7e.css';
import '../../css/r/r2woddkxu.css';
import '../../css/a/a3-shr0-o.css';
import '../../css/i/ioymjibtb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="js-6tyb7e"/><path class="r2woddkxu"/><path class="a3-shr0-o"/><path class="ioymjibtb"/></g>`,
		"fallback": "kubai-line:user-round-cog",
	});
}

export default Component;
