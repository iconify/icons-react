import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/opgr9y3rd.css';
import '../../css/o/o7kgjzu4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="opgr9y3rd"/><path class="o7kgjzu4r"/>`,
		"fallback": "lucide-extended:bug-off-filled",
	});
}

export default Component;
