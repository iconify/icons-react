import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xxy4eau_a.css';
import '../../css/u/uujgzzyfl.css';
import '../../css/k/kutpbcb0p.css';
import '../../css/z/z1o5j3bjl.css';
import '../../css/f/f8fwjtbsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xxy4eau_a"/><path class="uujgzzyfl wm-shadow"/><path class="kutpbcb0p"/><path class="z1o5j3bjl"/><path class="f8fwjtbsw"/></g>`,
		"fallback": "withicons-brutal:file-box",
	});
}

export default Component;
