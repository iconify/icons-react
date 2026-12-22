import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u3rqcff9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="u3rqcff9m"/>`,
		"fallback": "lucide-extended:file-question-mark-filled",
	});
}

export default Component;
