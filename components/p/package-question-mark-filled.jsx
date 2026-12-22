import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exe34v-jr.css';
import '../../css/d/djb5aqbdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="exe34v-jr"/><path class="djb5aqbdv"/>`,
		"fallback": "lucide-extended:package-question-mark-filled",
	});
}

export default Component;
