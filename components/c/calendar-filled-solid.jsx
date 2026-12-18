import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rgodokbde.css';
import '../../css/e/exi9gbdcu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rgodokbde"/><path clip-rule="evenodd" class="exi9gbdcu"/>`,
		"fallback": "pikaicons:calendar-filled-solid",
	});
}

export default Component;
