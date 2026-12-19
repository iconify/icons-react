import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/l/lbilz7b0q.css';
import '../../css/a/abwggcb9g.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="lbilz7b0q"/><path class="abwggcb9g"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:zoom",
	});
}

export default Component;
