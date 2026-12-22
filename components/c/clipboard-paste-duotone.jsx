import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ur4w93spx.css';
import '../../css/s/s4wbi-f4t.css';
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
		"content": `<g class="ft5dv1b6b"><path class="ur4w93spx"/><path class="s4wbi-f4t"/><path class="byw5_3baq"/><path class="emoy9fbht"/></g>`,
		"fallback": "lucide-extended:clipboard-paste-duotone",
	});
}

export default Component;
