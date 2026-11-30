import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/l/l1zyxmbzt.css';
import '../../css/a/anb_d31eg.css';
import '../../css/h/h5ddcz2iw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGvTdaod1o" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="l1zyxmbzt"/></mask></defs><g mask="url(#SVGvTdaod1o)"><path class="anb_d31eg"/></g><path class="h5ddcz2iw"/></g>`,
		"fallback": "kubai-duotone:boxing-glove",
	});
}

export default Component;
