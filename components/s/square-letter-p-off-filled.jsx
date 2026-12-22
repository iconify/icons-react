import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rxhdxab7o.css';
import '../../css/q/qbvrojbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="rxhdxab7o"/><path class="qbvrojbjk"/>`,
		"fallback": "lucide-extended:square-letter-p-off-filled",
	});
}

export default Component;
