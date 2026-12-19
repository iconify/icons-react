import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h2qe1jbsg.css';
import '../../css/n/n1oiz-fvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="h2qe1jbsg"/><path class="n1oiz-fvs"/></g>`,
		"fallback": "siunta:parcel-locker",
	});
}

export default Component;
