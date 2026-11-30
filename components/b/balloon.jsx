import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7d84l0-m.css';
import '../../css/g/gybvsebjv.css';
import '../../css/z/z94ck5vsj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="m7d84l0-m"/><path class="gybvsebjv"/><path class="z94ck5vsj"/></g>`,
		"fallback": "kubai-duotone:balloon",
	});
}

export default Component;
