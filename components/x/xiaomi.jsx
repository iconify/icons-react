import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/o/osvw2rjsd.css';
import '../../css/c/clb7esbeg.css';
import '../../css/k/ku8tctbei.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="osvw2rjsd"/><path class="clb7esbeg"/><path class="ku8tctbei"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:xiaomi",
	});
}

export default Component;
