import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/gca53i2qa.css';
import '../../css/i/i4xtb96nz.css';
import '../../css/s/saijtbc6r.css';
import '../../css/w/wcoy1ncez.css';
import '../../css/g/g6wtcvbqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="gca53i2qa wm-shadow"/><path class="i4xtb96nz"/><path class="saijtbc6r"/><path class="wcoy1ncez"/><path class="g6wtcvbqa"/></g>`,
		"fallback": "withicons-retro:person-cycling",
	});
}

export default Component;
