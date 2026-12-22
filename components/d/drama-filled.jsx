import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eq8adsg0j.css';
import '../../css/z/zw8sw33xh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eq8adsg0j"/><path clip-rule="evenodd" class="zw8sw33xh"/>`,
		"fallback": "lucide-extended:drama-filled",
	});
}

export default Component;
