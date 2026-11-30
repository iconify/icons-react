import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/t/t2x-msboj.css';
import '../../css/c/c3ve4xkxm.css';
import '../../css/h/hsi86tbze.css';
import '../../css/e/e_s9blbnu.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGzH4padal" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="t2x-msboj"/></mask></defs><g mask="url(#SVGzH4padal)"><path class="c3ve4xkxm"/></g><g mask="url(#SVGzH4padal)"><path class="hsi86tbze"/></g><path class="e_s9blbnu"/></g>`,
		"fallback": "kubai-duotone:orbit",
	});
}

export default Component;
