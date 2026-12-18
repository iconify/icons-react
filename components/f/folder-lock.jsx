import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/s/s2qr7i83e.css';
import '../../css/g/gd5vwbhgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><rect class="s2qr7i83e"/><path class="gd5vwbhgi"/></g>`,
		"fallback": "nodo:folder-lock",
	});
}

export default Component;
