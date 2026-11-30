import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oxw12d7_p.css';
import '../../css/x/xmv672o5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oxw12d7_p"/><path class="xmv672o5e"/>`,
		"fallback": "lucide-extended:train-high-speed-filled",
	});
}

export default Component;
