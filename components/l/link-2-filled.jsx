import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/d4p0zrbcf.css';
import '../../css/h/hldo3t_ml.css';
import '../../css/f/fm3jhdoaf.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4nJTFe7W" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d4p0zrbcf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hldo3t_ml"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fm3jhdoaf"/></g></mask><rect mask="url(#SVG4nJTFe7W)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:link-2-filled",
	});
}

export default Component;
