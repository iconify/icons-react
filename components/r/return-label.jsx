import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gog0avrhi.css';
import '../../css/n/nxf-2cbac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gog0avrhi"/><path class="nxf-2cbac"/></g>`,
		"fallback": "siunta:return-label",
	});
}

export default Component;
