import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/i/iqqyxl63t.css';
import '../../css/p/pl8tt0bqw.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="iqqyxl63t"/><path class="pl8tt0bqw"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:aave-aave",
	});
}

export default Component;
