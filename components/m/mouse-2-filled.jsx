import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ajwld_udn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ajwld_udn"/>`,
		"fallback": "tabler:mouse-2-filled",
	});
}

export default Component;
