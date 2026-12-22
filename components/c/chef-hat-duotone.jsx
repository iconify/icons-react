import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w9v-s3jtb.css';
import '../../css/k/k_vmy-mry.css';
import '../../css/a/a3a1e9pjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="w9v-s3jtb"/><path class="k_vmy-mry"/><path class="a3a1e9pjs"/></g>`,
		"fallback": "lucide-extended:chef-hat-duotone",
	});
}

export default Component;
