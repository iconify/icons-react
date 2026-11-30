import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/j/jk9ysj3zo.css';
import '../../css/k/kz48xgb3r.css';
import '../../css/y/yj0245btv.css';
import '../../css/m/mr_j9cbgj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGG8U6yb1r" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jk9ysj3zo"/><path class="kz48xgb3r"/></mask></defs><g mask="url(#SVGG8U6yb1r)"><path class="yj0245btv"/></g><path class="mr_j9cbgj"/></g>`,
		"fallback": "kubai-duotone:utensils",
	});
}

export default Component;
