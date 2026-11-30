import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/no7qg86eo.css';
import '../../css/u/u64n7bp2q.css';
import '../../css/r/r0vg44tts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="no7qg86eo"/><path class="u64n7bp2q"/><path class="r0vg44tts"/></g>`,
		"fallback": "lucide-extended:rows-2-plus-bottom-duotone",
	});
}

export default Component;
