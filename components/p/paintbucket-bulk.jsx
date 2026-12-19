import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zaqzt_mgd.css';
import '../../css/o/ogvm2zbgs.css';
import '../../css/d/dwrhg-b5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zaqzt_mgd"/><path class="ogvm2zbgs"/><path class="dwrhg-b5z"/></g>`,
		"fallback": "fmicon:paintbucket-bulk",
	});
}

export default Component;
