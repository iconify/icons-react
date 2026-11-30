import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/o8u77ibvb.css';
import '../../css/q/qs3lh8bmi.css';
import '../../css/s/s362dq5iy.css';
import '../../css/e/ekihwxo7i.css';
import '../../css/a/a6154nbnf.css';
import '../../css/n/n8j4qgbdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDrtPFe6k" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="o8u77ibvb"/><path class="qs3lh8bmi"/><path class="s362dq5iy"/><path class="ekihwxo7i"/></mask><g mask="url(#SVGDrtPFe6k)"><path class="a6154nbnf"/><path class="n8j4qgbdl"/></g></g>`,
		"fallback": "kineticons:badge-japanese-yen-filled",
	});
}

export default Component;
