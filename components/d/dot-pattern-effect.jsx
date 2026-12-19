import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bmr0jabvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bmr0jabvx"/>`,
		"fallback": "qingicon:dot-pattern-effect",
	});
}

export default Component;
