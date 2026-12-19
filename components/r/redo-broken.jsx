import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/th7l4qbfv.css';
import '../../css/f/f1my25bwx.css';
import '../../css/b/biv86gb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="th7l4qbfv"/><path class="f1my25bwx"/><path class="biv86gb5b"/></g>`,
		"fallback": "fmicon:redo-broken",
	});
}

export default Component;
