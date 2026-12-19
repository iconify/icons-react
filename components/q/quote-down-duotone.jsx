import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/sk4chvraw.css';
import '../../css/d/dkf4dabgu.css';
import '../../css/r/rs7z8qbod.css';
import '../../css/n/nivqate-m.css';
import '../../css/w/wz8rhnblf.css';
import '../../css/k/kr0wboboh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="sk4chvraw"/><path class="dkf4dabgu"/></g><path class="rs7z8qbod"/><path class="nivqate-m"/><path class="wz8rhnblf"/><path class="kr0wboboh"/></g>`,
		"fallback": "fmicon:quote-down-duotone",
	});
}

export default Component;
