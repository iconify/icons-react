import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b9u5g0bja.css';
import '../../css/h/hk57xntrv.css';
import '../../css/s/sigei6ulc.css';
import '../../css/i/i649x60vf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="b9u5g0bja"/><path class="hk57xntrv"/><path class="sigei6ulc"/><path class="i649x60vf"/></g>`,
		"fallback": "lucide-extended:mail-search-duotone",
	});
}

export default Component;
