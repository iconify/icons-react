import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aim0ujbji.css';
import '../../css/x/x0rebpmoq.css';
import '../../css/s/sk9zsmb-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aim0ujbji"/><path class="x0rebpmoq"/><circle class="sk9zsmb-v"/></g>`,
		"fallback": "lucide:person-wheelchair-mobility",
	});
}

export default Component;
