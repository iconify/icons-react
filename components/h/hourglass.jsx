import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w88uumjwb.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/hk198_eqn.css';
import '../../css/j/j1_zj1bso.css';
import '../../css/g/g_1szlbew.css';
import '../../css/a/a7yeccc5a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGgPcQ8bwf" clipPathUnits="userSpaceOnUse"><path class="w88uumjwb"/></clipPath><mask id="SVGB3uSrdoo" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hk198_eqn"/></mask></defs><g mask="url(#SVGB3uSrdoo)"><path class="j1_zj1bso"/></g><path class="g_1szlbew"/><g clip-path="url(#SVGgPcQ8bwf)"><path class="a7yeccc5a"/></g></g>`,
		"fallback": "kubai-duotone:hourglass",
	});
}

export default Component;
