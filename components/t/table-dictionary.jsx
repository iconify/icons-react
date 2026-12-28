import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b4z1ehbqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b4z1ehbqn"/>`,
		"fallback": "vadivam:table-dictionary",
	});
}

export default Component;
