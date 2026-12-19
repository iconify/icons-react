import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/a/akaa9xbeh.css';
import '../../css/l/lvqylbckv.css';
import '../../css/v/vi8b0_bok.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/g/gcbf7mbvx.css';
import '../../css/t/tbbq2qbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="akaa9xbeh"/><path class="lvqylbckv"/><path class="vi8b0_bok"/><g class="n52mgrb1s"><path class="gcbf7mbvx"/><path class="tbbq2qbjc"/></g></g>`,
		"fallback": "fmicon:figma-twotone",
	});
}

export default Component;
