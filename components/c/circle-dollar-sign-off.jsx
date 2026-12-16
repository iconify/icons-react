import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z1s3-gb-z.css';
import '../../css/h/h7xr7e3au.css';
import '../../css/h/hpwpk61_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z1s3-gb-z"/><path class="h7xr7e3au"/><path class="hpwpk61_q"/></g>`,
		"fallback": "lucide:circle-dollar-sign-off",
	});
}

export default Component;
