import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kdgjcxchc.css';
import '../../css/v/vs4qjhbvx.css';
import '../../css/h/htk7y3bjz.css';
import '../../css/o/oad5al33o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kdgjcxchc"/><path class="vs4qjhbvx"/></g><path class="htk7y3bjz"/><path class="oad5al33o"/></g>`,
		"fallback": "fmicon:brush-3-duotone",
	});
}

export default Component;
