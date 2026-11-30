import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/kgjc3mbau.css';
import '../../css/u/un4cr1bud.css';
import '../../css/x/xbx9lpbds.css';
import '../../css/n/n1_2_c_en.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGwVQUI0fF" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="kgjc3mbau"/></mask></defs><g mask="url(#SVGwVQUI0fF)"><path class="un4cr1bud"/></g><g mask="url(#SVGwVQUI0fF)"><path class="xbx9lpbds"/></g><path class="n1_2_c_en"/></g>`,
		"fallback": "kubai-duotone:list-checks",
	});
}

export default Component;
