import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l0-heisbr.css';
import '../../css/n/nygcshbpy.css';
import '../../css/i/iogsahb3j.css';
import '../../css/b/byw5_3baq.css';
import '../../css/e/emoy9fbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l0-heisbr"/><path class="nygcshbpy"/><path class="iogsahb3j"/><path class="byw5_3baq"/><path class="emoy9fbht"/></g>`,
		"fallback": "lucide-extended:clipboard-clock-duotone",
	});
}

export default Component;
