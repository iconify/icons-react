import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d_89eg6xv.css';
import '../../css/n/n-kjfknkw.css';
import '../../css/g/go9pwtbux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d_89eg6xv"/><path class="n-kjfknkw"/><path class="go9pwtbux"/></g>`,
		"fallback": "fmicon:sidebar-right-bulk",
	});
}

export default Component;
