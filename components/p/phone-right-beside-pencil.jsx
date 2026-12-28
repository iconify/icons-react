import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q8sypn-vt.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q8sypn-vt"/>`,
		"fallback": "pinhead:phone-right-beside-pencil",
	});
}

export default Component;
