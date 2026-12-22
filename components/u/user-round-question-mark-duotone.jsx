import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v7r1inbsi.css';
import '../../css/z/z0jcg8iku.css';
import '../../css/t/tnjwacbck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="v7r1inbsi"/><path class="z0jcg8iku"/><path class="tnjwacbck"/></g>`,
		"fallback": "lucide-extended:user-round-question-mark-duotone",
	});
}

export default Component;
