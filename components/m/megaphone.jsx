import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xabesga6b.css';
import '../../css/q/qbk4fgbwj.css';
import '../../css/c/cuevossgh.css';
import '../../css/q/qn2ye2yzn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGGlbDSbdJ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xabesga6b"/></mask></defs><g mask="url(#SVGGlbDSbdJ)"><path class="qbk4fgbwj"/></g><path class="cuevossgh"/><path class="qn2ye2yzn"/></g>`,
		"fallback": "kubai-duotone:megaphone",
	});
}

export default Component;
