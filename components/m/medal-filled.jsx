import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zsxzjmzrl.css';
import '../../css/o/oq10xbt8x.css';
import '../../css/m/mh0bc12ij.css';
import '../../css/z/zvg3vyivl.css';
import '../../css/y/yc1n9ns-t.css';
import '../../css/h/hieh39bht.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGk2R6cbBF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zsxzjmzrl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oq10xbt8x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mh0bc12ij"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zvg3vyivl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yc1n9ns-t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hieh39bht"/></g></mask><rect mask="url(#SVGk2R6cbBF)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:medal-filled",
	});
}

export default Component;
