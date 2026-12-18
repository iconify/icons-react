import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y7x6i3bbq.css';
import '../../css/c/cygnk2yir.css';
import '../../css/i/iubxm5btv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y7x6i3bbq"/><path class="cygnk2yir"/><path class="iubxm5btv"/>`,
		"fallback": "pikaicons:token-contrast",
	});
}

export default Component;
