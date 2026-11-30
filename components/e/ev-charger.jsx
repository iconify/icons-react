import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kszsuvb-a.css';
import '../../css/l/lntlf2jhf.css';
import '../../css/q/qumr4-b3j.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kszsuvb-a"/><path class="lntlf2jhf"/><path class="qumr4-b3j"/></g>`,
		"fallback": "kubai-duotone:ev-charger",
	});
}

export default Component;
