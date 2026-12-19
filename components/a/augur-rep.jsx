import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/t/tx70rub9q.css';
import '../../css/d/d47z0c_bz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="tx70rub9q"/><path class="d47z0c_bz"/></g>`,
		"fallback": "fmicon:augur-rep",
	});
}

export default Component;
