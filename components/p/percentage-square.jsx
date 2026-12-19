import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4giy5bta.css';
import '../../css/d/dxhf216bt.css';
import '../../css/t/t2mau4b5p.css';
import '../../css/b/btqmy897b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m4giy5bta"/><path class="dxhf216bt"/><path class="t2mau4b5p"/><path class="btqmy897b"/></g>`,
		"fallback": "fmicon:percentage-square",
	});
}

export default Component;
