import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/yn65uwbmt.css';
import '../../css/q/q5cgpmb4r.css';
import '../../css/d/djanaiu4g.css';
import '../../css/a/ae3yk2bar.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGUMagQdhL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yn65uwbmt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q5cgpmb4r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="djanaiu4g"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ae3yk2bar"/></g></mask><rect mask="url(#SVGUMagQdhL)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:wind-arrow-down-filled",
	});
}

export default Component;
