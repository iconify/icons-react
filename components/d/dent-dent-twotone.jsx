import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hwepm-o_j.css';
import '../../css/u/um0jsq-md.css';
import '../../css/d/d5mwcr-ru.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><g class="n52mgrb1s"><path class="hwepm-o_j"/><path class="um0jsq-md"/><path class="d5mwcr-ru"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:dent-dent-twotone",
	});
}

export default Component;
