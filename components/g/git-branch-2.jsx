import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/a/a8f478axb.css';
import '../../css/m/mhhfzibaz.css';
import '../../css/e/eoo-di8bc.css';
import '../../css/s/sttf7moum.css';
import '../../css/i/ipy4d-eds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="a8f478axb"/><path class="mhhfzibaz"/><path class="eoo-di8bc"/><path class="sttf7moum"/><path class="ipy4d-eds"/></g>`,
		"fallback": "biskit:git-branch-2",
	});
}

export default Component;
