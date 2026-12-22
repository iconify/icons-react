import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uc80d2qcm.css';
import '../../css/p/p-ws8_1ts.css';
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
		"content": `<g class="ft5dv1b6b"><path class="uc80d2qcm"/><path class="p-ws8_1ts"/><path class="byw5_3baq"/><path class="emoy9fbht"/></g>`,
		"fallback": "lucide-extended:clipboard-copy-duotone",
	});
}

export default Component;
