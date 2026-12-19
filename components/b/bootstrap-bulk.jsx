import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z25vc6ows.css';
import '../../css/g/go3tt_b7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z25vc6ows"/><path class="go3tt_b7r"/></g>`,
		"fallback": "fmicon:bootstrap-bulk",
	});
}

export default Component;
