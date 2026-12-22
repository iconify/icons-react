import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/agza9qevi.css';
import '../../css/v/v43gysxys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="agza9qevi"/><path class="v43gysxys"/>`,
		"fallback": "lucide-extended:clipboard-copy-filled",
	});
}

export default Component;
