import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mh0g7aczs.css';
import '../../css/m/m9b14vbcs.css';
import '../../css/k/kbolxcz4r.css';
import '../../css/t/t6be1mbgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mh0g7aczs"/><path class="m9b14vbcs"/><path class="kbolxcz4r"/><path class="t6be1mbgy"/></g>`,
		"fallback": "lucide-extended:table-tennis-duotone",
	});
}

export default Component;
