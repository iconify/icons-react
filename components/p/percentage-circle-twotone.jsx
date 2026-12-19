import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z873o-b7p.css';
import '../../css/t/tw6l9vvte.css';
import '../../css/t/t_gfz89gj.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z873o-b7p"/><path class="tw6l9vvte"/><path class="t_gfz89gj"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:percentage-circle-twotone",
	});
}

export default Component;
