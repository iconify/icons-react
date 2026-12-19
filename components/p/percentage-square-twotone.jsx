import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4giy5bta.css';
import '../../css/z/z873o-b7p.css';
import '../../css/t/tw6l9vvte.css';
import '../../css/t/t_gfz89gj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m4giy5bta"/><path class="z873o-b7p"/><path class="tw6l9vvte"/><path class="t_gfz89gj"/></g>`,
		"fallback": "fmicon:percentage-square-twotone",
	});
}

export default Component;
