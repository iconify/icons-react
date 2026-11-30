import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/ttg452bci.css';
import '../../css/m/m43x4cbue.css';
import '../../css/z/zn57bebij.css';
import '../../css/g/gi17a0b6a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ttg452bci"/><path class="m43x4cbue"/><path class="zn57bebij"/><path class="gi17a0b6a"/></g>`,
		"fallback": "kubai-duotone:signature",
	});
}

export default Component;
