import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dj02m_xxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="dj02m_xxk"/>`,
		"fallback": "lucide-extended:duck-filled",
	});
}

export default Component;
