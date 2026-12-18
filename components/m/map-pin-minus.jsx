import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gixv8g6dx.css';
import '../../css/a/atr8hqb_v.css';
import '../../css/g/gl773olsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gixv8g6dx"/><path class="atr8hqb_v"/><path class="gl773olsu"/></g>`,
		"fallback": "kubai-line:map-pin-minus",
	});
}

export default Component;
