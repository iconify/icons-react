import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/clxpvrbgo.css';
import '../../css/k/knj93qovz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="clxpvrbgo"/><path class="knj93qovz"/>`,
		"fallback": "lucide-extended:tablet-smartphone-filled",
	});
}

export default Component;
