import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pqeizzbud.css';
import '../../css/d/d6sau6wfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pqeizzbud"/><path class="d6sau6wfc"/>`,
		"fallback": "lucide-extended:shield-house-filled",
	});
}

export default Component;
